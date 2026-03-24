import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAppStore } from '@/store/useAppStore';
import { supabase } from '@/integrations/supabase/client';
import { Send, Image, FileText, User, Search, ArrowRight, X, Loader2, Mic, MicOff, StopCircle } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import PageHeader from '@/components/PageHeader';
import { toast } from 'sonner';

interface DirectChat {
  id: string;
  user1_id: string;
  user2_id: string;
  other_name?: string;
}

interface DMessage {
  id: string;
  chat_id: string;
  sender_id: string;
  content: string;
  image_url: string | null;
  file_url: string | null;
  file_name: string | null;
  audio_url: string | null;
  created_at: string;
}

const DirectChatPage = () => {
  const { user } = useAuth();
  const { t } = useAppStore();
  const [chats, setChats] = useState<DirectChat[]>([]);
  const [activeChat, setActiveChat] = useState<DirectChat | null>(null);
  const [messages, setMessages] = useState<DMessage[]>([]);
  const [input, setInput] = useState('');
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState<{ id: string; name: string } | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingImage, setPendingImage] = useState<File | null>(null);
  const [pendingImagePreview, setPendingImagePreview] = useState<string | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [showMediaMenu, setShowMediaMenu] = useState(false);

  useEffect(() => {
    if (user) fetchChats();
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  useEffect(() => {
    if (!activeChat) return;
    const channel = supabase.channel(`dm-${activeChat.id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'direct_messages', filter: `chat_id=eq.${activeChat.id}` },
        (payload) => { setMessages(prev => [...prev, payload.new as DMessage]); })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [activeChat?.id]);

  const fetchChats = async () => {
    if (!user) return;
    const { data } = await supabase.from('direct_chats').select('*')
      .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`);
    if (!data) return;
    const enriched: DirectChat[] = [];
    for (const chat of data) {
      const otherId = chat.user1_id === user.id ? chat.user2_id : chat.user1_id;
      const { data: p } = await supabase.from('profiles').select('name').eq('id', otherId).single();
      enriched.push({ ...chat, other_name: (p as any)?.name || 'مستخدم' });
    }
    setChats(enriched);
  };

  const openChat = async (chat: DirectChat) => {
    setActiveChat(chat);
    const { data } = await supabase.from('direct_messages').select('*').eq('chat_id', chat.id).order('created_at', { ascending: true });
    setMessages((data || []) as DMessage[]);
  };

  const handleSearch = async () => {
    if (!searchId.trim()) return;
    setLoading(true);
    const { data } = await supabase.from('profiles').select('id, name, user_id_short').eq('user_id_short', searchId.trim().toUpperCase()).single();
    if (data) setSearchResult({ id: (data as any).id, name: (data as any).name || 'مستخدم' });
    else { toast.error('لم يتم العثور على المستخدم'); setSearchResult(null); }
    setLoading(false);
  };

  const startChat = async () => {
    if (!searchResult || !user) return;
    if (searchResult.id === user.id) { toast.error('لا يمكنك محادثة نفسك'); return; }
    const { data: existing } = await supabase.from('direct_chats').select('*')
      .or(`and(user1_id.eq.${user.id},user2_id.eq.${searchResult.id}),and(user1_id.eq.${searchResult.id},user2_id.eq.${user.id})`);
    if (existing && existing.length > 0) {
      openChat({ ...existing[0], other_name: searchResult.name });
    } else {
      const { data: newChat, error } = await supabase.from('direct_chats').insert({ user1_id: user.id, user2_id: searchResult.id }).select().single();
      if (error) { toast.error('فشل إنشاء المحادثة'); return; }
      openChat({ ...(newChat as any), other_name: searchResult.name });
    }
    setShowSearch(false);
    setSearchId('');
    setSearchResult(null);
    fetchChats();
  };

  const uploadFile = async (file: File, folder: string) => {
    if (!user) return null;
    const ext = file.name.split('.').pop();
    const path = `${user.id}/${folder}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from('chat-files').upload(path, file);
    if (error) return null;
    const { data: { publicUrl } } = supabase.storage.from('chat-files').getPublicUrl(path);
    return publicUrl;
  };

  const sendMessage = async () => {
    if ((!input.trim() && !pendingImage && !pendingFile && !audioBlob) || !activeChat || !user) return;
    setIsSending(true);

    let imageUrl: string | null = null;
    let fileUrl: string | null = null;
    let fileName: string | null = null;
    let audioUrl: string | null = null;

    if (pendingImage) imageUrl = await uploadFile(pendingImage, 'images');
    if (pendingFile) {
      fileUrl = await uploadFile(pendingFile, 'files');
      fileName = pendingFile.name;
    }
    if (audioBlob) {
      const audioFile = new File([audioBlob], `voice_${Date.now()}.webm`, { type: 'audio/webm' });
      audioUrl = await uploadFile(audioFile, 'audio');
    }

    const content = input || (imageUrl ? '📷 صورة' : fileUrl ? `📎 ${fileName}` : audioUrl ? '🎤 رسالة صوتية' : '');

    await supabase.from('direct_messages').insert({
      chat_id: activeChat.id,
      sender_id: user.id,
      content,
      image_url: imageUrl,
      file_url: fileUrl,
      file_name: fileName,
      audio_url: audioUrl,
    });

    setInput('');
    setPendingImage(null);
    setPendingImagePreview(null);
    setPendingFile(null);
    setAudioBlob(null);
    setAudioPreviewUrl(null);
    setIsSending(false);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPendingImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPendingImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
    setShowMediaMenu(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPendingFile(file);
    setShowMediaMenu(false);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioPreviewUrl(url);
        stream.getTracks().forEach(t => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setShowMediaMenu(false);
    } catch {
      toast.error('تعذر الوصول إلى الميكروفون');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  if (!activeChat) {
    return (
      <div className="flex flex-col h-[100dvh] gradient-bg">
        <PageHeader title={t.messages} showBack={true} />
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          <button onClick={() => setShowSearch(!showSearch)} className="w-full glow-btn py-2.5 flex items-center justify-center gap-2 active:scale-95 text-sm">
            <Search className="w-4 h-4" /><span>{t.searchUser}</span>
          </button>

          {showSearch && (
            <div className="glass-card p-3 space-y-2 animate-fade-in">
              <input value={searchId} onChange={(e) => setSearchId(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full glass-input px-3 py-2 text-sm text-right text-foreground" placeholder={t.searchUserId} autoFocus dir="ltr" />
              <button onClick={handleSearch} disabled={loading} className="w-full glow-btn py-2 text-xs active:scale-95">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : t.search}
              </button>
              {searchResult && (
                <div className="flex items-center justify-between p-2 glass-card animate-fade-in">
                  <button onClick={startChat} className="glow-btn px-3 py-1.5 text-xs">{t.startChat}</button>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{searchResult.name}</span>
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"><User className="w-4 h-4" /></div>
                  </div>
                </div>
              )}
            </div>
          )}

          {chats.map((chat) => (
            <button key={chat.id} onClick={() => openChat(chat)}
              className="w-full glass-card p-3 flex items-center justify-between active:scale-[0.98] transition-transform">
              <ArrowRight className="w-4 h-4 text-muted-foreground -rotate-180" />
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">{chat.other_name}</span>
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"><User className="w-4 h-4" /></div>
              </div>
            </button>
          ))}

          {chats.length === 0 && !showSearch && (
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm">{t.noChats}</p>
              <p className="text-muted-foreground text-xs mt-1">ابحث عن مستخدم بالمعرف لبدء محادثة</p>
            </div>
          )}
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[100dvh] gradient-bg">
      <div className="flex-shrink-0 flex items-center justify-between px-3 py-2.5 border-b border-border/30">
        <div className="w-5" />
        <h1 className="text-sm font-bold">{activeChat.other_name}</h1>
        <button onClick={() => { setActiveChat(null); setMessages([]); }}><ArrowRight className="w-5 h-5" /></button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        {messages.map((msg) => {
          const isMe = msg.sender_id === user?.id;
          return (
            <div key={msg.id} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
              <div className="flex flex-col max-w-[80%] min-w-0">
                {msg.image_url && <img src={msg.image_url} alt="" className="rounded-xl w-full max-h-48 object-cover mb-1" />}
                {msg.file_url && (
                  <a href={msg.file_url} target="_blank" rel="noreferrer"
                    className={`flex items-center gap-2 px-3 py-2 rounded-2xl mb-1 text-sm ${isMe ? 'bg-primary/80 text-primary-foreground' : 'glass-card'}`}>
                    <FileText className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate max-w-[150px]">{msg.file_name || 'ملف'}</span>
                  </a>
                )}
                {(msg as any).audio_url && (
                  <audio controls src={(msg as any).audio_url} className="max-w-[200px] rounded-xl mb-1" style={{ height: 34 }} />
                )}
                {msg.content && (
                  <div className={`px-3 py-2 rounded-2xl text-sm break-words ${isMe ? 'bg-primary text-primary-foreground rounded-tr-md' : 'glass-card text-foreground rounded-tl-md'}`}>
                    {msg.content}
                  </div>
                )}
                <span className="text-[8px] text-muted-foreground mt-0.5">{new Date(msg.created_at).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Attachments preview */}
      {(pendingImagePreview || pendingFile || audioPreviewUrl) && (
        <div className="flex-shrink-0 mx-3 mb-1 glass-card p-2 flex items-center gap-2 flex-wrap animate-fade-in">
          {pendingImagePreview && <img src={pendingImagePreview} alt="" className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />}
          {pendingFile && (
            <div className="flex items-center gap-1 min-w-0">
              <FileText className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-xs truncate max-w-[120px]">{pendingFile.name}</span>
            </div>
          )}
          {audioPreviewUrl && (
            <div className="flex items-center gap-1">
              <Mic className="w-4 h-4 text-primary flex-shrink-0" />
              <audio controls src={audioPreviewUrl} style={{ height: 28 }} className="max-w-[130px]" />
            </div>
          )}
          <button onClick={() => { setPendingImage(null); setPendingImagePreview(null); setPendingFile(null); setAudioBlob(null); setAudioPreviewUrl(null); }} className="ml-auto flex-shrink-0 p-1">
            <X className="w-4 h-4 text-destructive" />
          </button>
          <p className="text-[10px] text-muted-foreground w-full text-right">أضف وصف ثم أرسل</p>
        </div>
      )}

      {/* Recording indicator */}
      {isRecording && (
        <div className="flex-shrink-0 mx-3 mb-1 glass-card p-2 flex items-center justify-between animate-fade-in">
          <button onClick={stopRecording} className="glow-btn px-3 py-1.5 text-xs flex items-center gap-1.5 active:scale-95">
            <StopCircle className="w-4 h-4" /> إيقاف
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-destructive font-bold animate-pulse">● جارٍ التسجيل</span>
            <MicOff className="w-4 h-4 text-destructive" />
          </div>
        </div>
      )}

      {/* Media menu */}
      {showMediaMenu && (
        <div className="flex-shrink-0 mx-3 mb-1 glass-card p-2 flex flex-col gap-1 animate-fade-in">
          <button onClick={() => imageInputRef.current?.click()} className="flex items-center gap-3 px-3 py-2 hover:bg-secondary/50 rounded-lg justify-end active:scale-95">
            <span className="text-sm">{t.uploadImage}</span><Image className="w-5 h-5 text-primary" />
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-3 px-3 py-2 hover:bg-secondary/50 rounded-lg justify-end active:scale-95">
            <span className="text-sm">{t.uploadFile}</span><FileText className="w-5 h-5 text-primary" />
          </button>
          <button onClick={startRecording} className="flex items-center gap-3 px-3 py-2 hover:bg-secondary/50 rounded-lg justify-end active:scale-95">
            <span className="text-sm">{t.voiceNote}</span><Mic className="w-5 h-5 text-primary" />
          </button>
        </div>
      )}

      <div className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2.5 border-t border-border/30">
        <div className="flex-1 flex items-center glass-input px-3 py-2 rounded-xl min-w-0">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 bg-transparent text-foreground outline-none text-right text-sm min-w-0" placeholder={t.typeMessage} />
        </div>
        <button onClick={() => setShowMediaMenu(!showMediaMenu)} className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center active:scale-90 flex-shrink-0">
          <span className="text-primary-foreground text-base font-bold">+</span>
        </button>
        <button onClick={sendMessage} disabled={isSending} className="w-8 h-8 rounded-xl glow-btn flex items-center justify-center active:scale-90 flex-shrink-0">
          {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
        <input ref={imageInputRef} type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
        <input ref={fileInputRef} type="file" onChange={handleFileSelect} className="hidden" />
      </div>
      <BottomNav />
    </div>
  );
};

export default DirectChatPage;
