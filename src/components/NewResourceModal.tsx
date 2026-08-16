import React, { useState } from 'react';
import { X, FileText, Send, Sparkles } from 'lucide-react';
import { Resource } from '../types';

interface NewResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddResource: (resource: Resource) => void;
}

export const NewResourceModal: React.FC<NewResourceModalProps> = ({
  isOpen,
  onClose,
  onAddResource,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Academic Wellness');
  const [readTime, setReadTime] = useState('4 min read');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('Anxiety, Finals, Coping');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const newRes: Resource = {
      id: `res-${Date.now()}`,
      title: title.trim(),
      category,
      readTime,
      description: description.trim(),
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      author: 'Dr. Alex Rivera',
    };

    onAddResource(newRes);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-[#D5EADB] overflow-hidden">
        <div className="p-6 bg-[#F8FAF9] border-b border-[#E5ECE8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E8F8F0] text-[#0E4336] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F2922]">Publish Student Wellness Resource</h3>
              <p className="text-xs text-[#52796F]">Add clinical exercises, guides, or worksheets</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#1E293B] uppercase">Guide Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Somatic Vagus Nerve Exercises for Exam Panic"
              className="w-full px-3.5 py-2.5 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1E293B] uppercase">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1]"
              >
                <option>Academic Wellness</option>
                <option>Somatic Techniques</option>
                <option>Interpersonal</option>
                <option>Burnout Recovery</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#1E293B] uppercase">Read Time</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="e.g. 5 min read"
                className="w-full px-3 py-2 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#1E293B] uppercase">Clinical Content / Summary *</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Step-by-step guidance, reframing techniques, or instructions for students..."
              className="w-full p-3 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1]"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#1E293B] uppercase">Tags (comma separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Anxiety, Exams, Breathing"
              className="w-full px-3.5 py-2 bg-[#F8FAF9] text-xs text-[#1E293B] rounded-xl border border-[#DCE8E1]"
            />
          </div>

          <div className="pt-3 border-t border-[#EDF2EF] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-[#64748B]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0E4336] text-white text-xs font-bold rounded-xl"
            >
              Publish to Student Library
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
