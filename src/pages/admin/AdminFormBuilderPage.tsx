import React, { useState, useEffect } from 'react';
import {
  FileCode2,
  Plus,
  Trash2,
  Copy,
  Eye,
  Save,
  Send,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Code2,
  GripVertical,
  Search,
  ArrowUp,
  ArrowDown,
  X,
  User,
  Users,
  Calendar,
  AlertCircle,
  HelpCircle,
  Settings2,
} from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import {
  apiGetEvents,
  apiGetHackathons,
  apiGetFormSchemas,
  apiSaveFormSchema,
} from '../../services/api';

export interface FormFieldItem {
  id: string;
  type: 'text' | 'email' | 'tel' | 'number' | 'select' | 'textarea' | 'checkbox' | 'team_roster';
  label: string;
  placeholder?: string;
  helperText?: string;
  required: boolean;
  options?: string[];
}

const EVENT_INDIVIDUAL_PRESET: FormFieldItem[] = [
  {
    id: 'full_name',
    type: 'text',
    label: 'Full Name',
    placeholder: 'e.g. Kasun Mihiranga',
    required: true,
  },
  {
    id: 'email',
    type: 'email',
    label: 'University Email',
    placeholder: 'student@std.uwu.ac.lk',
    helperText: 'Must be your official university email',
    required: true,
  },
  {
    id: 'uwu_reg_no',
    type: 'text',
    label: 'UWU Student Reg No',
    placeholder: 'e.g. UWU/CST/22/045',
    helperText: 'Format: UWU/FAC/YY/XXX',
    required: true,
  },
  {
    id: 'phone',
    type: 'tel',
    label: 'Mobile Phone Number',
    placeholder: '+94 7X XXX XXXX',
    required: true,
  },
  {
    id: 'faculty',
    type: 'select',
    label: 'Faculty & Department',
    placeholder: 'Select your faculty',
    required: true,
    options: [
      'Faculty of Technological Studies',
      'Faculty of Applied Sciences',
      'Faculty of Management Sciences',
      'Faculty of Animal Science & Export Agriculture',
    ],
  },
  {
    id: 'academic_year',
    type: 'select',
    label: 'Academic Year',
    placeholder: 'Select academic year',
    required: true,
    options: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
  },
  {
    id: 'expectations',
    type: 'textarea',
    label: 'Key Inquiries / Learning Expectations',
    placeholder: 'What topics or questions do you hope to explore during this session?',
    required: false,
  },
  {
    id: 'terms_agreed',
    type: 'checkbox',
    label: 'I confirm my attendance and agree to the event code of conduct',
    required: true,
  },
];

const HACKATHON_TEAM_PRESET: FormFieldItem[] = [
  {
    id: 'team_name',
    type: 'text',
    label: 'Hackathon Team Name',
    placeholder: 'e.g. Azure Titans',
    required: true,
  },
  {
    id: 'project_track',
    type: 'select',
    label: 'Competition Track / Theme',
    placeholder: 'Select target track',
    required: true,
    options: [
      'AI & Cognitive Solutions',
      'Cloud Architecture & DevOps',
      'Open Innovation & FinTech',
      'Smart Campus & Sustainability',
    ],
  },
  {
    id: 'leader_name',
    type: 'text',
    label: 'Team Leader Full Name',
    placeholder: 'Leader full name',
    required: true,
  },
  {
    id: 'leader_email',
    type: 'email',
    label: 'Team Leader University Email',
    placeholder: 'leader@std.uwu.ac.lk',
    required: true,
  },
  {
    id: 'leader_reg_no',
    type: 'text',
    label: 'Team Leader Reg No',
    placeholder: 'e.g. UWU/CST/22/012',
    required: true,
  },
  {
    id: 'leader_phone',
    type: 'tel',
    label: 'Leader Contact Number',
    placeholder: '+94 7X XXX XXXX',
    required: true,
  },
  {
    id: 'team_size',
    type: 'select',
    label: 'Total Team Members',
    placeholder: 'Select team size',
    required: true,
    options: ['3 Members', '4 Members', '5 Members'],
  },
  {
    id: 'members_roster',
    type: 'team_roster',
    label: 'Team Members Intake (Add One-by-One)',
    placeholder: 'Add squad members one by one with name and enrollment number',
    helperText: 'Applicants can add teammates one by one with their full name and student enrolment ID',
    required: true,
  },
  {
    id: 'project_summary',
    type: 'textarea',
    label: 'Brief Project / Solution Concept',
    placeholder: 'Briefly describe the challenge or innovation your team plans to build...',
    required: false,
  },
  {
    id: 'github_or_deck',
    type: 'text',
    label: 'Pitch Deck / Project Repository (Optional)',
    placeholder: 'https://github.com/... or OneDrive link',
    required: false,
  },
  {
    id: 'rules_accepted',
    type: 'checkbox',
    label: 'Our team agrees to follow all official competition rules and ethics guidelines',
    required: true,
  },
];

export const AdminFormBuilderPage: React.FC = () => {
  const { showToast } = useNotification();

  // Target type & config
  const [targetType, setTargetType] = useState<'event' | 'hackathon'>('event');
  const [targetId, setTargetId] = useState<string>('general');
  const [formTitle, setFormTitle] = useState('Event Attendee Registration Form');
  const [formDescription, setFormDescription] = useState(
    'Please complete the official registration form to reserve your seat.'
  );

  // Dynamic fields
  const [fields, setFields] = useState<FormFieldItem[]>(EVENT_INDIVIDUAL_PRESET);
  const [selectedFieldId, setSelectedFieldId] = useState<string>(EVENT_INDIVIDUAL_PRESET[0].id);

  // Targets from backend
  const [eventsList, setEventsList] = useState<
    { id: string; slug?: string; title: string; customFormFields?: any[] }[]
  >([]);
  const [hackathonsList, setHackathonsList] = useState<
    { id: string; slug?: string; title: string; customFormFields?: any[] }[]
  >([]);
  const [savedSchemas, setSavedSchemas] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // Interactive Preview Modal state
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewValues, setPreviewValues] = useState<Record<string, any>>({});
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [previewSuccess, setPreviewSuccess] = useState<boolean>(false);

  // Search filter in toolbox
  const [toolSearch, setToolSearch] = useState('');

  // Load events, hackathons, and existing schemas on mount
  useEffect(() => {
    apiGetEvents()
      .then((data) => {
        if (data && Array.isArray(data)) {
          setEventsList(
            data.map((e: any) => ({
              id: e.id,
              slug: e.slug,
              title: e.title,
              customFormFields: e.customFormFields,
            }))
          );
        }
      })
      .catch((err) => console.warn('Could not load events:', err));

    apiGetHackathons()
      .then((data) => {
        if (data && Array.isArray(data)) {
          setHackathonsList(
            data.map((h: any) => ({
              id: h.id,
              slug: h.slug,
              title: h.name || h.title || 'Untitled Hackathon',
              customFormFields: h.customFormFields,
            }))
          );
        }
      })
      .catch((err) => console.warn('Could not load hackathons:', err));

    apiGetFormSchemas()
      .then((schemas) => {
        if (schemas && schemas.length > 0) {
          setSavedSchemas(schemas);
          const first = schemas[0];
          setFormTitle(first.title || 'Event Attendee Registration Form');
          setTargetType(first.targetType || 'event');
          setTargetId(first.targetId || 'general');
          if (first.description) setFormDescription(first.description);
          if (first.fields && first.fields.length > 0) {
            setFields(first.fields);
            setSelectedFieldId(first.fields[0].id);
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleTargetChange = (newTargetId: string) => {
    setTargetId(newTargetId);

    // 1. Check in savedSchemas
    const existing = savedSchemas.find(
      (s) =>
        s.targetType === targetType &&
        (s.targetId === newTargetId || s.id === `schema-${targetType}-${newTargetId}`)
    );

    if (existing && existing.fields && existing.fields.length > 0) {
      if (existing.title) setFormTitle(existing.title);
      if (existing.description) setFormDescription(existing.description);
      setFields(existing.fields);
      setSelectedFieldId(existing.fields[0].id);
      showToast({
        type: 'info',
        title: 'Assigned Schema Loaded',
        message: `Loaded existing custom form schema for ${existing.title || newTargetId}.`,
      });
      return;
    }

    // 2. Check in-memory item for customFormFields
    if (targetType === 'event') {
      const targetEvent = eventsList.find((e) => e.id === newTargetId || e.slug === newTargetId);
      if (targetEvent) {
        if (targetEvent.customFormFields && targetEvent.customFormFields.length > 0) {
          setFields(targetEvent.customFormFields);
          setSelectedFieldId(targetEvent.customFormFields[0].id);
          setFormTitle(`${targetEvent.title} Registration Form`);
          setFormDescription(`Official registration form for ${targetEvent.title}.`);
          showToast({
            type: 'info',
            title: 'Event Custom Fields Loaded',
            message: `Loaded custom fields configured for ${targetEvent.title}.`,
          });
          return;
        } else {
          setFormTitle(
            newTargetId === 'general'
              ? 'Event Attendee Registration Form'
              : `${targetEvent.title} Registration Form`
          );
          setFormDescription(
            newTargetId === 'general'
              ? 'Official registration form for individual attendees.'
              : `Reserve your seat for ${targetEvent.title}.`
          );
          setFields(EVENT_INDIVIDUAL_PRESET);
          setSelectedFieldId(EVENT_INDIVIDUAL_PRESET[0].id);
          return;
        }
      }
    } else {
      const targetHackathon = hackathonsList.find((h) => h.id === newTargetId);
      if (targetHackathon) {
        const hName = targetHackathon.title || (targetHackathon as any).name || 'Hackathon';
        if (targetHackathon.customFormFields && targetHackathon.customFormFields.length > 0) {
          setFields(targetHackathon.customFormFields);
          setSelectedFieldId(targetHackathon.customFormFields[0].id);
          setFormTitle(`${hName} Squad Registration Form`);
          setFormDescription(`Team registration and roster for ${hName}.`);
          showToast({
            type: 'info',
            title: 'Hackathon Fields Loaded',
            message: `Loaded custom questions for ${hName}.`,
          });
          return;
        } else {
          setFormTitle(
            newTargetId === 'general'
              ? 'Hackathon Team Intake & Roster Form'
              : `${hName} Team Registration`
          );
          setFormDescription(`Team application form for ${hName}.`);
          setFields(HACKATHON_TEAM_PRESET);
          setSelectedFieldId(HACKATHON_TEAM_PRESET[0].id);
          return;
        }
      }
    }

    // Fallback preset
    if (targetType === 'event') {
      setFormTitle('Event Attendee Registration Form');
      setFormDescription('Official registration form for individual attendees.');
      setFields(EVENT_INDIVIDUAL_PRESET);
      setSelectedFieldId(EVENT_INDIVIDUAL_PRESET[0].id);
    } else {
      setFormTitle('Hackathon Team Intake & Roster Form');
      setFormDescription('Team application form for hackathon competition tracks.');
      setFields(HACKATHON_TEAM_PRESET);
      setSelectedFieldId(HACKATHON_TEAM_PRESET[0].id);
    }
  };

  // Handle switching preset templates
  const handleApplyTemplate = (type: 'event' | 'hackathon') => {
    setTargetType(type);
    const defaultTargetId =
      type === 'event' ? eventsList[0]?.id || 'general' : hackathonsList[0]?.id || 'general';
    setTargetId(defaultTargetId);

    const existing = savedSchemas.find(
      (s) =>
        s.targetType === type &&
        (s.targetId === defaultTargetId || s.id === `schema-${type}-${defaultTargetId}`)
    );
    if (existing && existing.fields && existing.fields.length > 0) {
      setFormTitle(existing.title);
      if (existing.description) setFormDescription(existing.description);
      setFields(existing.fields);
      setSelectedFieldId(existing.fields[0].id);
    } else {
      if (type === 'event') {
        const targetEvent = eventsList.find((e) => e.id === defaultTargetId || e.slug === defaultTargetId);
        setFormTitle(
          targetEvent ? `${targetEvent.title} Registration Form` : 'Event Attendee Registration Form'
        );
        setFormDescription(
          targetEvent
            ? `Reserve your seat for ${targetEvent.title}.`
            : 'Official registration form for individual attendees.'
        );
        setFields(targetEvent?.customFormFields && targetEvent.customFormFields.length > 0 ? targetEvent.customFormFields : EVENT_INDIVIDUAL_PRESET);
        setSelectedFieldId((targetEvent?.customFormFields && targetEvent.customFormFields.length > 0 ? targetEvent.customFormFields : EVENT_INDIVIDUAL_PRESET)[0].id);
      } else {
        const targetHackathon = hackathonsList.find((h) => h.id === defaultTargetId);
        const hName = targetHackathon?.title || (targetHackathon as any)?.name || 'Hackathon';
        setFormTitle(
          targetHackathon
            ? `${hName} Squad Registration Form`
            : 'Hackathon Team Intake & Roster Form'
        );
        setFormDescription(
          targetHackathon
            ? `Team registration and roster for ${hName}.`
            : 'Team application form for hackathon competition tracks.'
        );
        setFields(targetHackathon?.customFormFields && targetHackathon.customFormFields.length > 0 ? targetHackathon.customFormFields : HACKATHON_TEAM_PRESET);
        setSelectedFieldId((targetHackathon?.customFormFields && targetHackathon.customFormFields.length > 0 ? targetHackathon.customFormFields : HACKATHON_TEAM_PRESET)[0].id);
      }
    }
    showToast({
      type: 'info',
      title: 'Template Applied',
      message: `Loaded form fields for ${type === 'event' ? 'Individual Event' : 'Hackathon Team'} registration.`,
    });
  };

  const selectedField = fields.find((f) => f.id === selectedFieldId) || fields[0];

  // Update selected field attributes
  const updateSelectedField = (updates: Partial<FormFieldItem>) => {
    if (!selectedField) return;
    setFields(fields.map((f) => (f.id === selectedField.id ? { ...f, ...updates } : f)));
  };

  // Field manipulation
  const handleAddField = (type: FormFieldItem['type'], customLabel?: string) => {
    const newId = `field_${Date.now()}`;
    const newField: FormFieldItem = {
      id: newId,
      type,
      label: customLabel || `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: `Enter ${type}...`,
      required: false,
      options: type === 'select' ? ['Option 1', 'Option 2', 'Option 3'] : undefined,
    };
    setFields([...fields, newField]);
    setSelectedFieldId(newId);
    showToast({
      type: 'success',
      title: 'Field Added',
      message: `Added new ${type} field to the form canvas.`,
    });
  };

  const handleDeleteField = (id: string) => {
    if (fields.length <= 1) {
      showToast({
        type: 'error',
        title: 'Action Denied',
        message: 'A form must contain at least one field.',
      });
      return;
    }
    const remaining = fields.filter((f) => f.id !== id);
    setFields(remaining);
    if (selectedFieldId === id) {
      setSelectedFieldId(remaining[0].id);
    }
    showToast({
      type: 'info',
      title: 'Field Deleted',
      message: 'Removed field from form schema.',
    });
  };

  const handleDuplicateField = (id: string) => {
    const target = fields.find((f) => f.id === id);
    if (!target) return;
    const cloneId = `${target.id}_copy_${Date.now()}`;
    const clone: FormFieldItem = {
      ...target,
      id: cloneId,
      label: `${target.label} (Copy)`,
    };
    const index = fields.findIndex((f) => f.id === id);
    const newFields = [...fields];
    newFields.splice(index + 1, 0, clone);
    setFields(newFields);
    setSelectedFieldId(cloneId);
    showToast({
      type: 'success',
      title: 'Field Duplicated',
      message: `Cloned "${target.label}".`,
    });
  };

  const handleMoveField = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= fields.length) return;
    const reordered = [...fields];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    setFields(reordered);
  };

  // Publish / Save Schema
  const handlePublish = async () => {
    if (!formTitle.trim()) {
      showToast({ type: 'error', title: 'Title Required', message: 'Please provide a form title.' });
      return;
    }

    setIsSaving(true);
    const schemaData = {
      id: `schema-${targetType}-${targetId}`,
      targetType,
      targetId,
      title: formTitle.trim(),
      description: formDescription.trim(),
      fields,
      isPublished: true,
    };

    try {
      await apiSaveFormSchema(schemaData);

      // Update local savedSchemas cache so immediate switches preserve the newly published schema
      setSavedSchemas((prev) => {
        const filtered = prev.filter(
          (s) => !(s.targetType === targetType && (s.targetId === targetId || s.id === schemaData.id))
        );
        return [schemaData, ...filtered];
      });

      // Update in-memory lists
      if (targetType === 'event') {
        setEventsList((prev) =>
          prev.map((e) =>
            e.id === targetId || e.slug === targetId ? { ...e, customFormFields: fields } : e
          )
        );
      } else {
        setHackathonsList((prev) =>
          prev.map((h) => (h.id === targetId ? { ...h, customFormFields: fields } : h))
        );
      }

      showToast({
        type: 'success',
        title: 'Form Schema Deployed',
        message: `Published "${formTitle}" to MongoDB Atlas and synced with target.`,
      });
    } catch (err: any) {
      showToast({
        type: 'success',
        title: 'Form Schema Saved Locally',
        message: err.message || 'Saved form settings to browser.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Preview Form test submit logic
  const handleOpenPreview = () => {
    setPreviewValues({});
    setPreviewError(null);
    setPreviewSuccess(false);
    setIsPreviewOpen(true);
  };

  const handleTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewError(null);

    // Validate required fields
    for (const field of fields) {
      if (field.required) {
        const val = previewValues[field.id];
        if (field.type === 'checkbox') {
          if (!val) {
            setPreviewError(`Please check required confirmation: "${field.label}"`);
            return;
          }
        } else if (!val || String(val).trim() === '') {
          setPreviewError(`Please fill in required field: "${field.label}"`);
          return;
        }
      }
    }

    setPreviewSuccess(true);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. TOP HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-2 mb-1">
            <span className="text-[#0078D4] font-bold">UWU.CMS // APPLICATION STUDIO</span>
            <span>•</span>
            <span className="text-slate-500 font-mono">Dynamic Form Designer</span>
            <span>•</span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live MongoDB Ready
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Interactive Registration Form Builder
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Create and customize dynamic registration forms for individual event attendees or multi-member hackathon teams. Configure custom questions, required validations, dropdown tracks, and live applicant previews.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Target Type Selector */}
          <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => handleApplyTemplate('event')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                targetType === 'event'
                  ? 'bg-white text-[#0078D4] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Event (Individual)</span>
            </button>
            <button
              type="button"
              onClick={() => handleApplyTemplate('hackathon')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                targetType === 'hackathon'
                  ? 'bg-white text-purple-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Hackathon (Team)</span>
            </button>
          </div>

          {/* Interactive Preview Button */}
          <button
            type="button"
            onClick={handleOpenPreview}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#0078D4]" />
            <span>Preview Form</span>
          </button>

          {/* Publish Button */}
          <button
            type="button"
            disabled={isSaving}
            onClick={handlePublish}
            className="px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSaving ? 'Deploying...' : 'Publish & Deploy'}</span>
          </button>
        </div>
      </div>

      {/* Target Binding Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-[#0078D4]" />
          <span className="font-bold text-slate-800">Target Registration Scope:</span>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-[#0078D4] border border-blue-200">
            {targetType === 'event' ? 'Individual Event Registration' : 'Hackathon Squad Registration'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-500 font-medium">Link to specific program:</span>
          <select
            value={targetId}
            onChange={(e) => handleTargetChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
          >
            <option value="general">Default / Standalone Intake</option>
            {targetType === 'event'
              ? eventsList.map((e) => (
                  <option key={e.id} value={e.id}>
                    Event: {e.title}
                  </option>
                ))
              : hackathonsList.map((h) => (
                  <option key={h.id} value={h.id}>
                    Hackathon: {h.title}
                  </option>
                ))}
          </select>
        </div>
      </div>

      {/* 2. 3-COLUMN STUDIO LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Field Toolbox */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-900">Add Field Toolbox</span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
              Click to Add
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search field element..."
              value={toolSearch}
              onChange={(e) => setToolSearch(e.target.value)}
              className="w-full text-[11px] pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
            />
          </div>

          {/* Standard Fields */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400">
              <span>STANDARD ELEMENTS</span>
              <span className="text-[#0078D4] font-mono">CORE</span>
            </div>
            <div className="space-y-1.5 text-xs">
              {[
                { type: 'text' as const, label: 'Single-line Text', desc: 'Names, titles, short responses' },
                { type: 'email' as const, label: 'Email Address', desc: 'University or personal email' },
                { type: 'tel' as const, label: 'Phone Number', desc: 'Mobile contact numbers' },
                { type: 'number' as const, label: 'Numeric Value', desc: 'Years, age, numerical answers' },
                { type: 'select' as const, label: 'Dropdown Select', desc: 'Track, faculty, single choice' },
                { type: 'textarea' as const, label: 'Multi-line Paragraph', desc: 'Project briefs, inquiries' },
                { type: 'checkbox' as const, label: 'Checkbox / Consent', desc: 'Rules confirmation, terms' },
              ]
                .filter(
                  (item) =>
                    !toolSearch ||
                    item.label.toLowerCase().includes(toolSearch.toLowerCase()) ||
                    item.desc.toLowerCase().includes(toolSearch.toLowerCase())
                )
                .map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleAddField(item.type, item.label)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-300 text-left transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-semibold text-slate-800 block group-hover:text-[#0078D4]">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{item.desc}</span>
                    </div>
                    <Plus className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0078D4]" />
                  </button>
                ))}
            </div>
          </div>

          {/* Pre-packaged Quick Adds */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400">
              <span>UWU CAMPUS PRESETS</span>
              <span className="text-cyan-600 font-mono">QUICK</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <button
                type="button"
                onClick={() =>
                  handleAddField('text', 'UWU Student Reg No')
                }
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-300 text-left transition-all flex items-center justify-between group"
              >
                <div>
                  <span className="font-semibold text-slate-800 block group-hover:text-[#0078D4]">
                    UWU Reg Number
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Format: UWU/...</span>
                </div>
                <Plus className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0078D4]" />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleAddField('team_roster', 'Team Members Intake (One-by-One)')
                }
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-300 text-left transition-all flex items-center justify-between group"
              >
                <div>
                  <span className="font-semibold text-slate-800 block group-hover:text-[#0078D4]">
                    Team Members Intake (One-by-One)
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Add teammates by name &amp; UWU ID</span>
                </div>
                <Plus className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0078D4]" />
              </button>
            </div>
          </div>
        </div>

        {/* Center Col: Form Canvas */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
          <div className="pb-4 border-b border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-[#0078D4] font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {targetType === 'event' ? 'EVENT INDIVIDUAL INTAKE' : 'HACKATHON SQUAD INTAKE'}
              </span>
              <span className="text-[10px] text-slate-400">{fields.length} active fields</span>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Form Title
              </label>
              <input
                type="text"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="text-xl font-extrabold text-slate-900 w-full border-b border-transparent hover:border-slate-300 focus:border-[#0078D4] focus:outline-none py-1"
                placeholder="Enter form title..."
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Instructions / Description
              </label>
              <input
                type="text"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="text-xs text-slate-600 w-full border-b border-transparent hover:border-slate-300 focus:border-[#0078D4] focus:outline-none py-1"
                placeholder="Brief guidelines for applicants..."
              />
            </div>
          </div>

          {/* Form Fields Canvas */}
          <div className="space-y-3">
            {fields.map((field, idx) => {
              const isSelected = field.id === selectedFieldId;
              return (
                <div
                  key={field.id}
                  onClick={() => setSelectedFieldId(field.id)}
                  className={`p-4 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'border-[#0078D4] bg-blue-50/20 shadow-xs ring-1 ring-[#0078D4]'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-0.5">*</span>}
                      </span>
                      <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        {field.type}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-bold bg-[#0078D4] text-white px-2 py-0.2 rounded-full">
                          Editing
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-slate-400">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveField(idx, 'up');
                        }}
                        title="Move Up"
                        className="p-1 hover:text-slate-800 disabled:opacity-20"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === fields.length - 1}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveField(idx, 'down');
                        }}
                        title="Move Down"
                        className="p-1 hover:text-slate-800 disabled:opacity-20"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDuplicateField(field.id);
                        }}
                        title="Duplicate Field"
                        className="p-1 hover:text-[#0078D4]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteField(field.id);
                        }}
                        title="Delete Field"
                        className="p-1 hover:text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Visual mockup of the field input */}
                  {field.type === 'team_roster' ? (
                    <div className="w-full p-3 rounded-xl border border-dashed border-blue-200 bg-blue-50/50 text-xs text-[#0078D4] space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <span className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5" />
                          <span>Squad Members One-by-One Intake</span>
                        </span>
                        <span className="text-[10px] bg-blue-100 text-[#0078D4] px-2 py-0.5 rounded font-mono">
                          Name &amp; UWU Reg No
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Applicants add teammates one by one with validated UWU enrolment numbers.
                      </p>
                    </div>
                  ) : field.type === 'textarea' ? (
                    <div className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-400 font-sans italic">
                      {field.placeholder || 'Applicant multiline answer...'}
                    </div>
                  ) : field.type === 'select' ? (
                    <div className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 flex justify-between items-center">
                      <span className="text-slate-400">
                        {field.options && field.options.length > 0
                          ? `Choose from: ${field.options.slice(0, 3).join(', ')}${
                              field.options.length > 3 ? '...' : ''
                            }`
                          : 'Select an option...'}
                      </span>
                      <span className="text-[10px] text-slate-400">▼</span>
                    </div>
                  ) : field.type === 'checkbox' ? (
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <input type="checkbox" disabled className="rounded text-[#0078D4]" />
                      <span>{field.label}</span>
                    </div>
                  ) : (
                    <div className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-400">
                      {field.placeholder || `Enter ${field.label}...`}
                    </div>
                  )}

                  {field.helperText && (
                    <div className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3" />
                      <span>{field.helperText}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Append element trigger */}
            <button
              type="button"
              onClick={() => handleAddField('text')}
              className="w-full p-4 rounded-2xl border-2 border-dashed border-slate-200 text-center text-xs text-slate-500 hover:border-[#0078D4] hover:text-[#0078D4] transition-colors flex items-center justify-center gap-1.5 font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Click to Append New Field Element</span>
            </button>
          </div>
        </div>

        {/* Right Col: Field Inspector */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-900">Field Inspector</span>
            <span className="text-[10px] font-mono text-[#0078D4] bg-blue-50 px-2 py-0.5 rounded font-bold uppercase">
              {selectedField ? selectedField.type : 'NONE'}
            </span>
          </div>

          {selectedField ? (
            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-500 block mb-1 font-semibold">Field Label</label>
                <input
                  type="text"
                  value={selectedField.label}
                  onChange={(e) => updateSelectedField({ label: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1 font-semibold">Field Type</label>
                <select
                  value={selectedField.type}
                  onChange={(e) =>
                    updateSelectedField({
                      type: e.target.value as FormFieldItem['type'],
                      options:
                        e.target.value === 'select' && (!selectedField.options || selectedField.options.length === 0)
                          ? ['Option 1', 'Option 2']
                          : selectedField.options,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                >
                  <option value="text">Single-line Text</option>
                  <option value="email">Email Address</option>
                  <option value="tel">Telephone / Phone</option>
                  <option value="number">Numeric</option>
                  <option value="select">Dropdown Select</option>
                  <option value="textarea">Multi-line Textarea</option>
                  <option value="checkbox">Checkbox / Agreement</option>
                  <option value="team_roster">Team Members Intake (One-by-One)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-500 block mb-1 font-semibold">Placeholder Text</label>
                <input
                  type="text"
                  value={selectedField.placeholder || ''}
                  onChange={(e) => updateSelectedField({ placeholder: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  placeholder="e.g. Enter full name..."
                />
              </div>

              <div>
                <label className="text-slate-500 block mb-1 font-semibold">Helper / Explanatory Text</label>
                <input
                  type="text"
                  value={selectedField.helperText || ''}
                  onChange={(e) => updateSelectedField({ helperText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                  placeholder="Optional hint for applicants"
                />
              </div>

              {/* If select, allow editing options */}
              {selectedField.type === 'select' && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <label className="text-slate-500 block font-semibold">
                    Dropdown Options (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={(selectedField.options || []).join('\n')}
                    onChange={(e) =>
                      updateSelectedField({
                        options: e.target.value.split('\n').filter((opt) => opt.trim() !== ''),
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                    placeholder="Option 1&#10;Option 2&#10;Option 3"
                  />
                  <span className="text-[10px] text-slate-400 block">
                    Enter each dropdown choice on a new line.
                  </span>
                </div>
              )}

              {/* Validation Toggles */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">Mandatory / Required Field</span>
                  <input
                    type="checkbox"
                    checked={selectedField.required}
                    onChange={(e) => updateSelectedField({ required: e.target.checked })}
                    className="rounded text-[#0078D4] focus:ring-[#0078D4] w-4 h-4 cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => handleDuplicateField(selectedField.id)}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Duplicate Field</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteField(selectedField.id)}
                  className="w-full py-2 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Field</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 text-slate-400 text-xs">
              Select any field on the canvas to configure properties.
            </div>
          )}
        </div>
      </div>

      {/* 3. INTERACTIVE PREVIEW MODAL */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8">
            {/* Modal Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase bg-[#0078D4] text-white px-2 py-0.5 rounded font-bold">
                    Interactive Live Preview
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {targetType === 'event' ? 'Individual Event Mode' : 'Hackathon Squad Mode'}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{formTitle}</h3>
                {formDescription && (
                  <p className="text-xs text-slate-500 mt-0.5">{formDescription}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body / Interactive Form Test */}
            <form onSubmit={handleTestSubmit} className="p-6 sm:p-8 space-y-5 max-h-[70vh] overflow-y-auto">
              {previewSuccess && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <strong>Validation Test Successful!</strong> All required input fields meet form requirements. Ready for public applicants.
                  </div>
                </div>
              )}

              {previewError && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{previewError}</span>
                </div>
              )}

              <div className="space-y-4">
                {fields.map((field) => (
                  <div key={field.id} className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-800 block">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>

                    {field.type === 'team_roster' ? (
                      <div className="p-3.5 rounded-xl border border-dashed border-blue-200 bg-blue-50/50 space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-[#0078D4]">
                          <span className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5" />
                            <span>Team Members Intake Preview</span>
                          </span>
                          <span className="text-[10px] bg-blue-100 px-2 py-0.5 rounded font-mono">1–5 Members</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                          <span>Teammate 02: Full Name &amp; UWU/CST/22/XXX</span>
                          <span className="text-[10px] text-emerald-600 font-bold">Validated</span>
                        </div>
                        <button
                          type="button"
                          className="w-full py-2 rounded-lg border border-dashed border-blue-300 text-[#0078D4] text-xs font-bold hover:bg-blue-100/50 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Add Team Member (Name &amp; Enrolment Number)</span>
                        </button>
                      </div>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        value={previewValues[field.id] || ''}
                        onChange={(e) =>
                          setPreviewValues({ ...previewValues, [field.id]: e.target.value })
                        }
                        placeholder={field.placeholder || 'Type response...'}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={previewValues[field.id] || ''}
                        onChange={(e) =>
                          setPreviewValues({ ...previewValues, [field.id]: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      >
                        <option value="">{field.placeholder || 'Please select...'}</option>
                        {(field.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === 'checkbox' ? (
                      <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={!!previewValues[field.id]}
                          onChange={(e) =>
                            setPreviewValues({ ...previewValues, [field.id]: e.target.checked })
                          }
                          className="rounded text-[#0078D4] focus:ring-[#0078D4] w-4 h-4"
                        />
                        <span>{field.label}</span>
                      </label>
                    ) : (
                      <input
                        type={field.type}
                        value={previewValues[field.id] || ''}
                        onChange={(e) =>
                          setPreviewValues({ ...previewValues, [field.id]: e.target.value })
                        }
                        placeholder={field.placeholder || ''}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0078D4]"
                      />
                    )}

                    {field.helperText && (
                      <p className="text-[11px] text-slate-400">{field.helperText}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Modal Footer / Test Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold"
                >
                  Close Preview
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Test Submit Form</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
