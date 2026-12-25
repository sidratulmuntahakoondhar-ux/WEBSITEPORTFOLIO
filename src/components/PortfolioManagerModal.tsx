import { useEffect, useState, type ChangeEvent } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioItem,
} from '../data/portfolio';
import { generatePortfolioTsCode, isSafeMediaUrl } from '../utils/video';

interface PortfolioManagerModalProps {
  isOpen: boolean;
  initialItemId?: string;
  items: PortfolioItem[];
  onClose: () => void;
  onSaveItems: (nextItems: PortfolioItem[]) => void;
  onResetDefaults: () => void;
}

const EDITABLE_CATEGORIES = PORTFOLIO_CATEGORIES.filter((c) => c !== 'All') as Array<
  PortfolioItem['category']
>;

export function PortfolioManagerModal({
  isOpen,
  initialItemId,
  items,
  onClose,
  onSaveItems,
  onResetDefaults,
}: PortfolioManagerModalProps) {
  const [selectedId, setSelectedId] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialItemId && items.some((i) => i.id === initialItemId)) {
      setSelectedId(initialItemId);
    } else if (items.length > 0) {
      setSelectedId(items[0].id);
    } else {
      setSelectedId('');
    }
    setUrlError('');
  }, [isOpen, initialItemId, items]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedItem = items.find((i) => i.id === selectedId) ?? items[0] ?? null;

  const updateField = <K extends keyof PortfolioItem>(
    key: K,
    value: PortfolioItem[K]
  ) => {
    if (!selectedItem) return;
    if ((key === 'videoUrl' || key === 'thumbnail') && typeof value === 'string') {
      if (!isSafeMediaUrl(value)) {
        setUrlError('Please enter a valid https://, http://, or relative / path URL.');
      } else {
        setUrlError('');
      }
    }
    const next = items.map((item) =>
      item.id === selectedItem.id ? { ...item, [key]: value } : item
    );
    onSaveItems(next);
  };

  const handleLocalVideoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedItem) return;
    const objectUrl = URL.createObjectURL(file);
    updateField('videoUrl', objectUrl);
    e.target.value = '';
  };

  const handleAddProject = () => {
    const newId = `project-${Date.now()}`;
    const nextItem: PortfolioItem = {
      id: newId,
      title: 'New Video Project',
      category: 'Cinematic Edits',
      format: '16:9 Widescreen',
      duration: '01:00',
      description: 'Add a short summary describing the editing style and story.',
      thumbnail: '',
      videoUrl: '',
    };
    onSaveItems([nextItem, ...items]);
    setSelectedId(newId);
  };

  const handleDeleteSelected = () => {
    if (!selectedItem) return;
    const next = items.filter((item) => item.id !== selectedItem.id);
    onSaveItems(next);
    setSelectedId(next[0]?.id ?? '');
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatePortfolioTsCode(items));
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Manage portfolio videos"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden border border-[#28231B] bg-[#0B0A08]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#28231B] px-6 py-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#F5F2EB]">
              Manage Portfolio Videos
            </h3>
            <p className="mt-0.5 text-xs text-[#A8A194]">
              Swap placeholders with YouTube, Vimeo, MP4 links, or a local preview file. Changes save in your browser.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close manager"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#28231B] text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Split */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
          {/* Left project list */}
          <div className="border-b border-[#28231B] p-4 md:col-span-4 md:border-r md:border-b-0">
            <button
              type="button"
              onClick={handleAddProject}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#D4AF37] px-4 py-2 text-xs font-semibold tracking-[0.05em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Project</span>
            </button>

            <div className="mt-4 flex flex-col gap-1.5">
              {items.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full border px-3.5 py-3 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#161411] text-[#F5F2EB]'
                        : 'border-transparent bg-transparent text-[#B8B2A6] hover:border-[#28231B] hover:bg-[#11100D]'
                    }`}
                  >
                    <p className="truncate text-sm font-medium">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#9E9789]">
                      {item.category} · {item.videoUrl ? 'Linked' : 'Placeholder'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right editor form */}
          <div className="p-6 md:col-span-8">
            {selectedItem ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="pm-title"
                      className="block text-xs font-medium text-[#D4AF37]"
                    >
                      Project Title
                    </label>
                    <input
                      id="pm-title"
                      type="text"
                      value={selectedItem.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      className="mt-1.5 w-full border border-[#28231B] bg-[#070707] px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pm-category"
                      className="block text-xs font-medium text-[#D4AF37]"
                    >
                      Category
                    </label>
                    <select
                      id="pm-category"
                      value={selectedItem.category}
                      onChange={(e) =>
                        updateField(
                          'category',
                          e.target.value as PortfolioItem['category']
                        )
                      }
                      className="mt-1.5 w-full border border-[#28231B] bg-[#070707] px-3.5 py-2.5 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                    >
                      {EDITABLE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="pm-format"
                        className="block text-xs font-medium text-[#D4AF37]"
                      >
                        Format
                      </label>
                      <select
                        id="pm-format"
                        value={selectedItem.format}
                        onChange={(e) =>
                          updateField(
                            'format',
                            e.target.value as PortfolioItem['format']
                          )
                        }
                        className="mt-1.5 w-full border border-[#28231B] bg-[#070707] px-3 py-2.5 text-sm text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="16:9 Widescreen">16:9 Widescreen</option>
                        <option value="9:16 Vertical">9:16 Vertical</option>
                        <option value="2.39:1 Anamorphic">2.39:1 Anamorphic</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="pm-duration"
                        className="block text-xs font-medium text-[#D4AF37]"
                      >
                        Duration
                      </label>
                      <input
                        id="pm-duration"
                        type="text"
                        placeholder="01:30"
                        value={selectedItem.duration}
                        onChange={(e) => updateField('duration', e.target.value)}
                        className="mt-1.5 w-full border border-[#28231B] bg-[#070707] px-3 py-2.5 font-mono text-sm tabular-nums text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Video URL + Local file upload */}
                <div>
                  <label
                    htmlFor="pm-video"
                    className="block text-xs font-medium text-[#D4AF37]"
                  >
                    Video URL (YouTube, Vimeo, or direct MP4/WebM)
                  </label>
                  <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                    <input
                      id="pm-video"
                      type="text"
                      placeholder="https://youtu.be/... or https://vimeo.com/..."
                      value={selectedItem.videoUrl}
                      onChange={(e) => updateField('videoUrl', e.target.value)}
                      className="flex-1 border border-[#28231B] bg-[#070707] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#6B6559] focus:border-[#D4AF37] focus:outline-none"
                    />
                    <label className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 border border-[#28231B] bg-[#14120F] px-4 py-2 text-xs font-semibold text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap shrink-0">
                      <Upload className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Preview File</span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/quicktime"
                        onChange={handleLocalVideoUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  {urlError && (
                    <p className="mt-1.5 text-xs text-[#E7C967]">{urlError}</p>
                  )}
                </div>

                {/* Thumbnail URL */}
                <div>
                  <label
                    htmlFor="pm-thumb"
                    className="block text-xs font-medium text-[#D4AF37]"
                  >
                    Cover Thumbnail Image URL
                  </label>
                  <input
                    id="pm-thumb"
                    type="text"
                    placeholder="/src/assets/images/... or https://..."
                    value={selectedItem.thumbnail}
                    onChange={(e) => updateField('thumbnail', e.target.value)}
                    className="mt-1.5 w-full border border-[#28231B] bg-[#070707] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#6B6559] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="pm-desc"
                    className="block text-xs font-medium text-[#D4AF37]"
                  >
                    Description
                  </label>
                  <textarea
                    id="pm-desc"
                    rows={3}
                    value={selectedItem.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    className="mt-1.5 w-full border border-[#28231B] bg-[#070707] px-3.5 py-2.5 text-sm leading-[1.6] text-[#F5F2EB] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#28231B] pt-4">
                  <button
                    type="button"
                    onClick={handleDeleteSelected}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8B2A6] transition-colors duration-200 hover:text-[#E7C967]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove Project</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#B8B2A6]">
                Select or add a project to start editing.
              </p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#28231B] bg-[#070707] px-6 py-4">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8A194] transition-colors duration-200 hover:text-[#F5F2EB]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex min-h-[40px] items-center gap-2 border border-[#28231B] px-4 py-2 text-xs font-semibold text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copied Code</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copy Config Code</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] bg-[#D4AF37] px-5 py-2 text-xs font-semibold tracking-[0.06em] text-[#070707] transition-colors duration-200 hover:bg-[#E7C967]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
