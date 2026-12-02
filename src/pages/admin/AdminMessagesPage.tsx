import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  Send,
  Paperclip,
  User,
  Shield,
  FileText,
  Printer,
  ChevronRight,
  ExternalLink,
  Calendar,
  Check,
} from 'lucide-react';
import { INITIAL_MESSAGES } from '../../data/messagesData';
import { useNotification } from '../../context/NotificationContext';
import { ContactMessage } from '../../types';
import { apiGetContactMessages, apiUpdateContactMessageStatus } from '../../services/api';

const DEFAULT_EMPTY_MSG: ContactMessage = {
  id: 'empty',
  senderName: 'Communications Queue',
  senderEmail: 'inbox@msclubuwu.org',
  subject: 'No unhandled messages in queue',
  message: 'All incoming dispatches and public inquiries from the Contact portal have been processed.',
  inquiryCategory: 'General Inquiry',
  timestamp: new Date().toLocaleDateString(),
  status: 'Resolved',
  priority: 'Normal',
};

export const AdminMessagesPage: React.FC = () => {
  const { showToast } = useNotification();
  const [messages, setMessages] = useState<ContactMessage[]>(INITIAL_MESSAGES);
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage>(
    INITIAL_MESSAGES.length > 0 ? INITIAL_MESSAGES[0] : DEFAULT_EMPTY_MSG
  );

  useEffect(() => {
    apiGetContactMessages()
      .then((data) => {
        if (data && data.length > 0) {
          setMessages(data);
          setSelectedMsg(data[0]);
        }
      })
      .catch((err) => console.warn('Could not fetch messages from backend:', err));
  }, []);
  const [replyText, setReplyText] = useState(
    `Dear Mr. Dilhan,\n\nThank you for your enthusiastic response and the generous offer of Platinum Tier Sponsorship for UWU INVENTRIX 2026. On behalf of the Microsoft Student Club UWU and our Faculty patron, we are thrilled to welcome Virtusa on board!`
  );

  const handleResolveTicket = async () => {
    if (selectedMsg.id && selectedMsg.id !== 'empty') {
      try {
        await apiUpdateContactMessageStatus(selectedMsg.id, 'Resolved');
        setMessages((prev) =>
          prev.map((m) => (m.id === selectedMsg.id ? { ...m, status: 'Resolved' } : m))
        );
        setSelectedMsg((prev) => ({ ...prev, status: 'Resolved' }));
        showToast({
          type: 'success',
          title: 'Ticket Resolved',
          message: 'Status updated to Resolved in backend.',
        });
      } catch (err: any) {
        showToast({
          type: 'error',
          title: 'Update Failed',
          message: err.message || 'Could not update status.',
        });
      }
    } else {
      showToast({
        type: 'info',
        title: 'Ticket Resolved',
        message: 'Status updated to Resolved.',
      });
    }
  };

  const handleSendReply = () => {
    showToast({
      type: 'success',
      title: 'Official Reply Dispatched',
      message: `Email sent to ${selectedMsg.senderEmail} and logged in audit trail.`,
    });
  };

  const handleApplyTemplate = (templateName: string) => {
    showToast({
      type: 'info',
      title: 'Template Inserted',
      message: `Applied response template: "${templateName}"`,
    });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // COMMUNICATIONS INBOX</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold">Dispatch v2.4 Online</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Messages, Inquiries & Sponsor Proposals
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Triage, respond to, and assign incoming dispatches from the public Contact portal, corporate sponsors, speakers, and UWU students.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Export Complete',
                message: 'All message threads exported to communications archive.',
              })
            }
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Thread Archive</span>
          </button>
          <button
            onClick={() =>
              showToast({
                type: 'info',
                title: 'Direct Broadcast',
                message: 'Opening club-wide broadcast composer...',
              })
            }
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Compose Direct Broadcast</span>
          </button>
        </div>
      </div>

      {/* 2. 4 METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Unread Inquiries</span>
          <div className="text-2xl sm:text-3xl font-black text-[#0078D4] font-mono">
            07 <span className="text-xs text-rose-500 font-sans font-bold">+2 new</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Since last sync (09:00 AM)</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Sponsorship Proposals</span>
          <div className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">
            03 <span className="text-xs text-slate-400 font-sans">Active</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Tier: Platinum / Gold</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Azure Tech Support</span>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
            04 <span className="text-xs text-slate-400 font-sans">Tickets</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Token activation queue</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Avg. First Response</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">
            3.4 <span className="text-xs text-slate-400 font-sans">hrs</span>
          </div>
          <span className="text-[11px] text-slate-500 block">SLA Target &lt; 24h (98.2% on-time)</span>
        </div>
      </div>

      {/* 3. 2-COLUMN INBOX & THREAD DETAIL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Message Thread List */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full">
                All (38)
              </span>
              <span className="text-slate-500 hover:text-slate-900 cursor-pointer font-medium">
                Unread (7)
              </span>
              <span className="text-slate-500 hover:text-slate-900 cursor-pointer font-medium">
                Sponsors (3)
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => setSelectedMsg(msg)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  selectedMsg.id === msg.id
                    ? 'border-[#0078D4] bg-blue-50/40 shadow-xs'
                    : 'border-slate-100 hover:border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{msg.senderName}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{msg.timestamp}</span>
                </div>

                <div className="text-xs font-semibold text-slate-800 line-clamp-1">
                  {msg.subject}
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {msg.message}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {msg.inquiryCategory}
                  </span>
                  {msg.priority === 'High Priority' && (
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                      High Priority
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Message Detailed View */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  {selectedMsg.inquiryCategory}
                </span>
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Verified Entity
                </span>
                <span className="text-[10px] font-mono text-slate-400">ID: {selectedMsg.id}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                {selectedMsg.subject}
              </h2>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <button
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Printed',
                    message: 'Printing official correspondence dispatch.',
                  })
                }
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
                title="Print dispatch"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sender Details Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                {selectedMsg.senderName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <strong className="block text-slate-900 text-sm">{selectedMsg.senderName}</strong>
                <span className="text-slate-500">{selectedMsg.organization}</span>
                <span className="text-[#0078D4] block">{selectedMsg.senderEmail}</span>
              </div>
            </div>

            <div className="sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200">
              <span className="text-slate-400 text-[10px] uppercase block">ASSIGNED LEAD</span>
              <strong className="text-slate-800 text-xs mt-0.5 block">
                {selectedMsg.assignedLead || 'Kasun Perera (MLSA Gold)'}
              </strong>
              <span className="text-emerald-600 text-[10px] font-semibold">Under Evaluation</span>
            </div>
          </div>

          {/* Message Content */}
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-sans">
            {selectedMsg.message}
          </div>

          {/* Attachment Preview if any */}
          <div className="p-3.5 rounded-2xl bg-blue-50/50 border border-blue-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#0078D4] shrink-0" />
              <div>
                <span className="font-semibold text-slate-800 block">
                  Virtusa_INVENTRIX2026_Sponsorship_Letter.pdf
                </span>
                <span className="text-[10px] text-slate-400 font-mono">1.4 MB • Cryptographically Signed PDF</span>
              </div>
            </div>
            <button
              onClick={() =>
                showToast({
                  type: 'info',
                  title: 'Attachment Downloaded',
                  message: 'Virtusa sponsorship proposal letter saved.',
                })
              }
              className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 hover:bg-blue-100 text-[#0078D4] font-semibold text-xs"
            >
              Download
            </button>
          </div>

          {/* 1-Click Canned Templates */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              1-CLICK CANNED RESPONSE TEMPLATES
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => handleApplyTemplate('Send Sponsorship Deck')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium"
              >
                <FileText className="w-3.5 h-3.5 text-[#0078D4]" />
                <span>Send Sponsorship Deck (PDF)</span>
              </button>
              <button
                onClick={() => handleApplyTemplate('Schedule Teams Sync')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium"
              >
                <Calendar className="w-3.5 h-3.5 text-[#0078D4]" />
                <span>Schedule Teams Sync (30 min)</span>
              </button>
              <button
                onClick={() => handleApplyTemplate('Acknowledge Receipt')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium"
              >
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Acknowledge Receipt &amp; Review</span>
              </button>
            </div>
          </div>

          {/* Official Reply Box */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-bold text-[#0078D4] border-b-2 border-[#0078D4] pb-1">
                  Official Reply (Email & Teams)
                </span>
                <span className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  Internal Board Note
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">To: {selectedMsg.senderEmail}</span>
            </div>

            <textarea
              rows={4}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleResolveTicket}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs"
              >
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Resolve / Close Ticket</span>
              </button>

              <button
                type="button"
                onClick={handleSendReply}
                className="px-6 py-2.5 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Reply via Email & Teams</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
