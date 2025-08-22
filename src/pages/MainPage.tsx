import { Link } from 'react-router-dom';
import { useState } from 'react';
import Footer from '../components/Footer';
import Header from '../components/Header';

function MainPage() {
    const pairs = [
        { kh: 'ស្វាគមន៍ទៅកាន់ផ្ទាំងគេហទំព័រ', en: 'Welcome to the Main Page' },
        { kh: 'ការណែនាំ:', en: 'Introduction:' },
        { kh: 'នេះជាឧទាហរណ៍នៃអត្ថបទជាភាសាខ្មែរ។ វាអាចត្រូវបានបន្ថែមឬកែប្រែដើម្បីសម្របខ្លួននឹងមាតិការបស់អ្នក។', en: 'This is an example of English content. You can extend or edit these cards to match your real content.' },
        { kh: 'ទំនាក់ទំនង: support@example.com', en: 'Contact: support@example.com' }
    ];

    const khmerText = pairs.map(p => p.kh).join('\n\n');
    const englishText = pairs.map(p => p.en).join('\n\n');

    const [copied, setCopied] = useState<{ kh?: boolean; en?: boolean }>({});

    const copyToClipboard = async (lang: 'kh' | 'en') => {
        try {
            await navigator.clipboard.writeText(lang === 'kh' ? khmerText : englishText);
            setCopied(prev => ({ ...prev, [lang]: true }));
            setTimeout(() => setCopied(prev => ({ ...prev, [lang]: false })), 2000);
        } catch {
            // ignore errors
        }
    };

    return (
        <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
            {/*  <!-- Header --> */}
            <Header />

            {/* <!-- Main content --> */}

            <div className="w-full mx-auto px-4 py-12">
                {/*  <!-- Hero --> */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 mb-8 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">Two-language Dashboard</h1>
                        <p className="mt-1 text-slate-600">Khmer (left) and English (right) — beautiful synchronized cards for quick reading and actions.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/khmer" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md shadow">
                            <i className="fas fa-language"></i>
                            Khmer Page
                        </Link>
                        <Link to="/english" className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-md shadow">
                            <i className="fas fa-globe"></i>
                            English Page
                        </Link>
                    </div>
                </div>

                {/*  <!-- Two-column cards --> */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/*  <!-- Khmer card --> */}
                    <div className="rounded-xl bg-white shadow-lg ring-1 ring-slate-100 overflow-hidden flex flex-col h-full">
                        <div className="flex items-center justify-between px-6 py-4 border-b">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-amber-400 text-white flex items-center justify-center text-lg font-bold">ខ</div>
                                <div>
                                    <h2 className="text-lg font-semibold">ខ្មែរ</h2>
                                    <p className="text-sm text-slate-500">មាតិកាយូនីកូដខ្មែរ (ឆ្វេង)</p>
                                    <p>{pairs[0]?.kh || ''}</p>
                                </div>
                            </div>
                           
                            <div className="flex items-center gap-2">
                                <button onClick={() => copyToClipboard('kh')} className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-md text-sm shadow-sm">
                                    <i className="fas fa-copy"></i>
                                    {copied.kh ? 'Copied' : 'Copy'}
                                </button>
                                <Link to="/khmer" className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-md text-sm hover:bg-slate-50">
                                    <i className="fas fa-arrow-right"></i>
                                    Open
                                </Link>
                            </div>
                        </div>

                        <div className="p-6 flex-1 overflow-y-auto">
                            <div className="space-y-4 khmer-text text-slate-700 leading-relaxed">
                                {pairs.map((p, i) => (
                                    <div key={i} className="bg-amber-50 border-l-4 border-amber-300 rounded-md p-4">
                                        <p className="font-semibold text-amber-700 mb-1">កថាខណ្ឌ {i + 1}</p>
                                        <p>{p.kh}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* <!-- English card --> */}
                    <div className="rounded-xl bg-white shadow-lg ring-1 ring-slate-100 overflow-hidden flex flex-col h-full">
                        <div className="flex items-center justify-between px-6 py-4 border-b">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center text-lg font-bold">EN</div>
                                <div>
                                    <h2 className="text-lg font-semibold">English</h2>
                                    <p className="text-sm text-slate-500">English translation / content (right)</p>
                                    <p>{pairs[0]?.en || ''}</p>
                                    
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => copyToClipboard('en')} className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-sm shadow-sm">
                                    <i className="fas fa-copy"></i>
                                    {copied.en ? 'Copied' : 'Copy'}
                                </button>
                                <Link to="/english" className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-md text-sm hover:bg-slate-50">
                                    <i className="fas fa-arrow-right"></i>
                                    Open
                                </Link>
                            </div>
                        </div>

                        <div className="p-6 flex-1 overflow-y-auto">
                            <div className="space-y-4 text-slate-700 leading-relaxed">
                                {pairs.map((p, i) => (
                                    <div key={i} className="bg-amber-50 border-l-4 border-amber-300 rounded-md p-4">
                                        <p className="font-semibold text-amber-700 mb-1">Paragraph {i + 1}</p>
                                        <p>{p.en}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- Footer actions --> */}
                <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-600">Tip: Use the Copy button to quickly copy the whole language content.</p>
                    <div className="flex items-center gap-3">
                        <Link to="/khmer" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md shadow"><i className="fas fa-arrow-right"></i>Open Khmer</Link>
                        <Link to="/english" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md shadow"><i className="fas fa-arrow-right"></i>Open English</Link>
                    </div>
                </div>

                {/* <!-- Footer --> */}
                <Footer />
            </div>
        </div>
    );
}

export default MainPage;