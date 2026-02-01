import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Upload, Camera, Mic, ArrowLeft, Sparkles, ArrowRight, X, StopCircle, FileText } from 'lucide-react';
import { cn } from '../lib/utils';
import { useScrollReveal } from '../hooks/useScrollReveal';
import axios from 'axios';
import { generateDigiLockerPDF } from '../utils/pdfGenerator';

const AIVerification = () => {
    const navigate = useNavigate();
    const reveal = useScrollReveal();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [isResultOpen, setIsResultOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<any>(null);
    const [startMode, setStartMode] = useState<'voice' | 'text' | 'upload'>('voice');

    const handleFileProcessed = async (file: File) => {
        setIsLoading(true);
        // Reset previous results
        setAnalysisResult(null);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await axios.post('/api/records/upload-search', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            const data = response.data;
            if (data && data.length > 0) {
                // Success - Show first record
                const record = data[0];
                setAnalysisResult({
                    survey_number: record.survey_number,
                    village: record.village,
                    owner_name: record.owner_name,
                    doc_name: file.name
                });
                setIsResultOpen(true);
            } else {
                // Not Found - Show Suggestion Modal
                setAnalysisResult({
                    error: true,
                    doc_name: file.name
                });
                setIsResultOpen(true);
            }

        } catch (error) {
            console.error("Upload failed", error);
            alert("Failed to analyze document. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans flex flex-col overflow-x-hidden text-slate-900">
            {/* Global Loader Overlay */}
            {isLoading && (
                <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
                    <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                    <p className="text-lg font-bold text-slate-700 animate-pulse">Analyzing Document...</p>
                    <p className="text-sm text-slate-500">Extracting text & verifying records</p>
                </div>
            )}
            <Navbar />

            {/* Premium Header - Royal Blue Theme */}
            <div className="relative bg-[#1e3a8a] text-white pt-20 pb-32 md:pt-28 md:pb-56 px-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a] via-[#1e47b8] to-[#f8fafc] opacity-95"></div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-40 h-40 md:w-80 md:h-80 bg-blue-400/20 rounded-full blur-[100px] animate-[float_6s_ease-in-out_infinite]"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 md:w-80 md:h-80 bg-purple-500/20 rounded-full blur-[100px] animate-[float_8s_ease-in-out_infinite_reverse]"></div>

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider mb-6 animate-[reveal-up_1s_ease-out] shadow-lg">
                        <Sparkles className="w-3 h-3 text-yellow-400" /> Powered by Advanced AI
                    </div>
                    <h1 className="text-3xl md:text-6xl font-bold mb-6 tracking-tight font-serif drop-shadow-2xl animate-[reveal-up_1s_ease-out_0.2s_both]">
                        Instant Document Verification
                    </h1>
                    <p className="text-base md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto animate-[reveal-up_1s_ease-out_0.4s_both] font-medium opacity-90">
                        Experience the future of land governance. Verify records instantly using our <span className="text-white font-semibold underline decoration-yellow-400 decoration-2 underline-offset-4">AI-powered</span> document analysis.
                    </p>
                </div>
            </div>

            {/* Action Cards - Vibrant & Premium */}
            <div
                ref={reveal.ref}
                className={cn(
                    "relative z-20 -mt-24 md:-mt-32 pb-20 md:pb-32 px-6 transition-all duration-1000 transform",
                    reveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                )}
            >
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1: Document Upload */}
                        <ActionCard
                            title="Document Upload"
                            description="Upload a PDF or Image. AI extracts survey numbers instantly."
                            icon={<Upload className="w-7 h-7 text-white" />}
                            gradient="from-blue-500 to-blue-600"
                            border="group-hover:border-blue-300"
                            shadow="group-hover:shadow-blue-500/20"
                            delay={0}
                            onClick={() => document.getElementById('doc-upload')?.click()}
                        />

                        {/* Card 2: Camera Scan */}
                        <ActionCard
                            title="Camera Scan"
                            description="Snap a photo of the document to verify it on the go."
                            icon={<Camera className="w-7 h-7 text-white" />}
                            gradient="from-purple-500 to-purple-600"
                            border="group-hover:border-purple-300"
                            shadow="group-hover:shadow-purple-500/20"
                            delay={150}
                            onClick={() => setIsCameraOpen(true)}
                        />

                        {/* Card 3: Chat & Voice Search */}
                        <ActionCard
                            title="Chat & Voice Search"
                            description='Type or speak "Find records in Kankipadu" to search instantly.'
                            icon={<Mic className="w-7 h-7 text-white" />}
                            gradient="from-orange-500 to-orange-600"
                            border="group-hover:border-orange-300"
                            shadow="group-hover:shadow-orange-500/20"
                            delay={300}
                            onClick={() => { setStartMode('voice'); setIsModalOpen(true); }}
                        />
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="group inline-flex items-center gap-3 text-slate-500 hover:text-[#1e3a8a] font-medium transition-all px-8 py-3 rounded-full hover:bg-white hover:shadow-md border border-slate-200"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Home</span>
                    </button>
                </div>
            </div>

            <Footer />

            {/* Hidden File Input for Card 1 */}
            <input
                type="file"
                id="doc-upload"
                className="hidden"
                accept="image/*,application/pdf"
                onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                        handleFileProcessed(e.target.files[0]);
                    }
                }}
            />

            {/* AI Chat Modal (Only for Voice/Chat) */}
            {isModalOpen && (
                <VoiceSearchModal
                    onClose={() => setIsModalOpen(false)}
                    initialMode={startMode}
                />
            )}

            {/* Live Camera Modal */}
            {isCameraOpen && (
                <CameraModal
                    onClose={() => setIsCameraOpen(false)}
                    onCapture={(file) => {
                        setIsCameraOpen(false);
                        handleFileProcessed(file);
                    }}
                />
            )}

            {/* Dedicated Analysis Result Modal (For Direct Uploads & Camera) */}
            {isResultOpen && analysisResult && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 backdrop-blur-md p-4 animate-in fade-in duration-300" onClick={() => setIsResultOpen(false)}>
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
                        {/* Dynamic Header: Green for Success, Red for Failure */}
                        <div className={cn(
                            "p-6 text-center text-white",
                            analysisResult.error ? "bg-red-600" : "bg-emerald-600"
                        )}>
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                                {analysisResult.error ? (
                                    <X className="w-8 h-8 text-white" />
                                ) : (
                                    <FileText className="w-8 h-8 text-white" />
                                )}
                            </div>
                            <h3 className="font-bold text-xl">{analysisResult.error ? "No Records Found" : "Analysis Complete"}</h3>
                            <p className="text-emerald-100 text-sm mt-1">{analysisResult.doc_name}</p>
                        </div>

                        <div className="p-6 space-y-4">
                            {analysisResult.error ? (
                                // --- ERROR STATE / SUGGESTION ---
                                <div className="space-y-4 text-center">
                                    <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm font-medium">
                                        We could not find any official records matching the details in this document.
                                    </div>
                                    <p className="text-slate-600 font-semibold">
                                        Suggested Action:
                                    </p>
                                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                                        <p className="text-slate-800 font-bold text-sm mb-1">Meet Concerned Officer</p>
                                        <p className="text-xs text-slate-500">Please visit the MRO Office with your physical documents for manual verification.</p>
                                    </div>
                                    <button onClick={() => setIsResultOpen(false)} className="w-full px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 shadow-lg">
                                        Close
                                    </button>
                                </div>
                            ) : (
                                // --- SUCCESS STATE ---
                                <>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-xs text-slate-400 uppercase font-bold">Survey No</p>
                                            <p className="font-mono font-bold text-slate-900 text-lg">{analysisResult.survey_number}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400 uppercase font-bold">Village</p>
                                            <p className="font-medium text-slate-900">{analysisResult.village}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-xs text-slate-400 uppercase font-bold">Owner Name</p>
                                            <p className="font-medium text-slate-900 text-lg">{analysisResult.owner_name}</p>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-3">
                                        <button onClick={() => setIsResultOpen(false)} className="flex-1 px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50">
                                            Close
                                        </button>
                                        <button
                                            onClick={() => generateDigiLockerPDF(analysisResult)}
                                            className="flex-1 px-4 py-2 bg-[#1e3a8a] text-white rounded-xl font-bold text-sm hover:bg-blue-800 shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2"
                                        >
                                            <FileText className="w-4 h-4" /> Download PDF
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

interface ActionCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    gradient: string;
    border: string;
    shadow: string;
    delay: number;
    onClick: () => void;
}

const ActionCard = ({ title, description, icon, gradient, border, shadow, delay, onClick }: ActionCardProps) => (
    <div
        onClick={onClick}
        style={{ transitionDelay: `${delay}ms` }}
        className="group relative h-full cursor-pointer perspective-1000"
    >
        {/* Card Background with Glassmorphism & Gradient */}
        <div className={cn(
            "absolute inset-0 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 transition-all duration-500",
            border,
            shadow,
            "group-hover:-translate-y-2 group-hover:scale-[1.02]"
        )}></div>

        {/* Subtle Inner Gradient for "Premium" Feel */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-slate-50/50 rounded-[2.5rem] opacity-50"></div>

        <div className="relative z-10 p-6 md:p-10 flex flex-col h-full transform transition-transform duration-500 group-hover:-translate-y-2">
            {/* Icon Container */}
            <div className={cn(
                "w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-6 md:mb-8 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 bg-gradient-to-br",
                gradient
            )}>
                {icon}
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-700 transition-all">
                {title}
            </h3>

            <p className="text-sm md:text-base text-slate-500 leading-relaxed font-medium mb-6 md:mb-8 flex-grow group-hover:text-slate-600">
                {description}
            </p>

            <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-slate-900 transition-colors uppercase tracking-wider">
                Start Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
        </div>
    </div>
);

// --- Voice Search Modal Component ---

interface Message {
    id: string;
    sender: 'user' | 'ai';
    text?: string;
    record?: any;
    isError?: boolean;
}

const VoiceSearchModal = ({ onClose, initialMode }: { onClose: () => void, initialMode: 'voice' | 'text' | 'upload' }) => {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', sender: 'ai', text: "Hello! Using AI, I can find land records for you. You can say something like 'Find survey number 101 in Kankipadu' or upload a document." }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Handle Initial Modes
    useEffect(() => {
        if (initialMode === 'voice') {
            handleVoiceStart();
        } else if (initialMode === 'upload') {
            // Small delay to allow modal to render
            setTimeout(() => {
                fileInputRef.current?.click();
            }, 500);
        }
    }, []);

    const speak = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleVoiceStart = () => {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        // @ts-ignore
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        setIsListening(true);

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInputValue(transcript);
            handleSend(transcript);
        };

        recognition.onerror = (event: any) => {
            console.error(event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    const handleSend = async (text: string = inputValue) => {
        if (!text.trim()) return;

        // Add user message
        const userMsg: Message = { id: Date.now().toString(), sender: 'user', text };
        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        setIsLoading(true);

        try {
            const res = await axios.post('/api/records/ai-search', { query: text });
            const data = res.data;

            if (data && data.length > 0) {
                // Determine Success Message
                const record = data[0];
                const successText = `I found a record for Survey Number ${record.survey_number} in ${record.village}.`;

                const aiMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    sender: 'ai',
                    text: successText,
                    record: record
                };
                setMessages(prev => [...prev, aiMsg]);
                speak(successText);
            } else {
                // Not Found Error
                const errorText = "Required data not found in my database. Meet the concerned officers, they will help you.";
                const errorMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    sender: 'ai',
                    text: errorText,
                    isError: true
                };
                setMessages(prev => [...prev, errorMsg]);
                speak(errorText);
            }

        } catch (err) {
            console.error(err);
            const errorText = "I encountered a system error. Please try again.";
            const errorMsg: Message = { id: (Date.now() + 1).toString(), sender: 'ai', text: errorText, isError: true };
            setMessages(prev => [...prev, errorMsg]);
            speak(errorText);
        } finally {
            setIsLoading(false);
        }
    };

    // Drag and Drop Handlers
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileProcess(e.dataTransfer.files[0]);
        }
    };

    // File Input Handler
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFileProcess(e.target.files[0]);
        }
    };

    const handleFileProcess = (file: File) => {
        const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: `Uploaded: ${file.name}` };
        setMessages(prev => [...prev, userMsg]);

        // Mocking OCR -> Search
        setTimeout(() => {
            handleSend(`Analyze this document ${file.name}`);
        }, 500);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 backdrop-blur-md p-4 animate-in fade-in duration-300"
            onClick={onClose} // Click outside to close
        >
            <div
                className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300 relative"
                onClick={(e) => e.stopPropagation()} // Prevent close when clicking inside
            >

                {/* Header */}
                <div className="bg-[#1e3a8a] p-4 flex justify-between items-center text-white shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                            <Sparkles className="w-5 h-5 text-yellow-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">AI Assistant</h3>
                            <p className="text-xs text-blue-200">Revenue Department</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Chat Area */}
                <div
                    className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50"
                    onDragOver={(e) => { e.preventDefault(); }}
                    onDrop={handleDrop}
                >
                    {messages.map((msg) => (
                        <div key={msg.id} className={cn("flex gap-4 animate-in slide-in-from-bottom-2 duration-300", msg.sender === 'user' ? "flex-row-reverse" : "")}>
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                msg.sender === 'user' ? "bg-slate-200" : "bg-blue-100"
                            )}>
                                {msg.sender === 'user' ? <div className="w-4 h-4 bg-slate-500 rounded-full" /> : <Sparkles className="w-4 h-4 text-[#1e3a8a]" />}
                            </div>

                            <div className="space-y-2 max-w-[80%]">
                                {msg.text && (
                                    <div className={cn(
                                        "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                                        msg.sender === 'user' ? "bg-white text-slate-700 rounded-tr-none" : "bg-[#1e3a8a] text-white rounded-tl-none",
                                        msg.isError ? "bg-red-50 text-red-600 border border-red-100 font-medium" : ""
                                    )}>
                                        {msg.text}
                                    </div>
                                )}

                                {/* Record Result Card */}
                                {msg.record && (
                                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-lg animate-in fade-in zoom-in-95 duration-500">
                                        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-100">
                                            <FileText className="w-5 h-5 text-emerald-600" />
                                            <span className="font-bold text-slate-800">Record Found (Form 1B)</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p className="text-xs text-slate-400 uppercase font-bold">Survey No</p>
                                                <p className="font-mono font-bold text-slate-900">{msg.record.survey_number}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400 uppercase font-bold">Owner</p>
                                                <p className="font-medium text-slate-900">{msg.record.owner_name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-400 uppercase font-bold">Village</p>
                                                <p className="font-medium text-slate-900">{msg.record.village}</p>
                                            </div>
                                        </div>
                                        <button className="mt-4 w-full bg-emerald-50 text-emerald-700 py-2 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors">
                                            View Full Record
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <Sparkles className="w-4 h-4 text-[#1e3a8a]" />
                            </div>
                            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-2 items-center">
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-200"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100 shrink-0">
                    <div className="flex gap-2 relative">
                        {/* Hidden File Input */}
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileSelect}
                            className="hidden"
                            accept="image/*,application/pdf"
                        />

                        <button
                            onClick={handleVoiceStart}
                            className={cn(
                                "p-3 rounded-full transition-all duration-300 shadow-md",
                                isListening ? "bg-red-500 text-white animate-pulse" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            )}
                        >
                            {isListening ? <StopCircle className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                        </button>

                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask AI... or Drag & Drop File"
                                className="w-full bg-slate-50 border border-slate-200 rounded-full pl-5 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                            />
                            <button
                                onClick={() => handleSend()}
                                disabled={!inputValue.trim() || isLoading}
                                className="absolute right-2 top-1.5 p-1.5 bg-[#1e3a8a] text-white rounded-full hover:bg-blue-800 disabled:opacity-50 disabled:hover:bg-[#1e3a8a] transition-colors shadow-md"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    <div className="text-center mt-2">
                        <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">Powered by Govt AI • Secure • Encrypted</p>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Camera Modal Component ---

const CameraModal = ({ onClose, onCapture }: { onClose: () => void, onCapture: (file: File) => void }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let stream: MediaStream | null = null;

        const startCamera = async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' }
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera access denied:", err);
                alert("Could not access camera. Please check permissions.");
                onClose();
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            // Set canvas size to match video
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            // Draw
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                // Convert to file
                canvas.toBlob(blob => {
                    if (blob) {
                        const file = new File([blob], "captured_doc.jpg", { type: "image/jpeg" });
                        onCapture(file);
                    }
                }, 'image/jpeg');
            }
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative w-full max-w-3xl h-full md:h-auto md:aspect-video bg-black flex flex-col items-center justify-center overflow-hidden md:rounded-3xl border border-white/10 shadow-2xl">

                {/* Close Button */}
                <button onClick={onClose} className="absolute top-6 right-6 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-white/20 backdrop-blur-md transition-colors">
                    <X className="w-6 h-6" />
                </button>

                {/* Video Feed */}
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                />

                {/* Hidden processing canvas */}
                <canvas ref={canvasRef} className="hidden" />

                {/* Controls Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-8 flex justify-center items-center bg-gradient-to-t from-black/80 to-transparent">
                    <button
                        onClick={handleCapture}
                        className="w-20 h-20 bg-white rounded-full border-4 border-slate-300 shadow-[0_0_0_4px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
                    >
                        <div className="w-16 h-16 bg-white rounded-full border-2 border-slate-900/10"></div>
                    </button>
                    <p className="absolute bottom-2 text-white/60 text-xs font-medium uppercase tracking-widest">Tap to Scan</p>
                </div>

                <div className="absolute top-6 left-6 flex items-center gap-3">
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <span className="text-white text-sm font-bold tracking-wide shadow-black drop-shadow-md">LIVE SCANNER</span>
                </div>
            </div>
        </div>
    );
};

export default AIVerification;
