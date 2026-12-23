"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  LogOut,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  RefreshCw,
  Building2,
  GraduationCap,
  Award,
  Phone,
  FileText,
  History,
  LayoutDashboard,
  Bell,
  Plus,
  Trash2,
  Edit3,
  ArrowUp,
  ArrowDown,
  X,
  Calendar,
  Download,
  ExternalLink,
  ChevronRight,
  Archive,
  FolderPlus,
  HardDrive,
  Camera,
  UploadCloud,
  ImageIcon,
  Sparkles,
  BookOpen,
  UserCheck,
  Target,
  FolderArchive,
  Search,
  Layers,
  FileCode,
  Paperclip,
  Link2,
} from "lucide-react";
import {
  SiteContent,
  AuditLogEntry,
  NoticeItem,
  DisclosureDocument,
  GalleryAlbum,
  CoePortalEntry,
  LeadershipContent,
  PopupSettings,
  INITIAL_POPUP_SETTINGS,
  QuickLinksBarContent,
  INITIAL_QUICK_LINKS_BAR,
} from "@/lib/contentStore";

export interface CentralMediaAsset {
  id: string;
  name: string;
  url: string;
  type: "pdf" | "image" | "link";
  sourceModule: string;
  fileSize?: string;
  usageCount: number;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<
    "leadership" | "coe" | "gallery" | "disclosures" | "notices" | "popup" | "quickLinks" | "nptel" | "conference" | "media" | "homepage" | "admissions" | "departments" | "placements" | "contact" | "audit"
  >("leadership");
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Media Library Search & Filter
  const [mediaSearchQuery, setMediaSearchQuery] = useState("");
  const [mediaTypeFilter, setMediaTypeFilter] = useState<"ALL" | "pdf" | "image" | "link">("ALL");

  // Audit Log Search & Filter
  const [auditSearchQuery, setAuditSearchQuery] = useState("");

  // Popup Settings Form State
  const [popupForm, setPopupForm] = useState<PopupSettings>(INITIAL_POPUP_SETTINGS);

  // Quick Links Bar Form State
  const [quickLinksForm, setQuickLinksForm] = useState<QuickLinksBarContent>(INITIAL_QUICK_LINKS_BAR);



  // Leadership Management Form State
  const [leadershipForm, setLeadershipForm] = useState<LeadershipContent>({
    correspondentName: "",
    correspondentTitle: "Correspondent & Managing Trustee",
    correspondentPhoto: "/images/logo-seal.png",
    correspondentQuote: "",
    principalName: "",
    principalTitle: "Principal & Academic Head",
    principalPhoto: "/images/logo-seal.png",
    principalQuote: "",
    visionText: "",
    missionPoints: [],
    status: "published",
    lastUpdated: new Date().toISOString(),
  });

  // Notice Management States
  const [noticeFilter, setNoticeFilter] = useState<string>("ALL");
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<NoticeItem | null>(null);
  const [previewNotice, setPreviewNotice] = useState<NoticeItem | null>(null);

  const [noticeFormData, setNoticeFormData] = useState<{
    id: string;
    title: string;
    category: "Graduation" | "Academic" | "Exam" | "General" | "Placement" | string;
    date: string;
    isNew: boolean;
    link: string;
    priority: number;
    status: "published" | "draft" | "archived";
  }>({
    id: "",
    title: "",
    category: "Academic",
    date: new Date().toISOString().split("T")[0],
    isNew: true,
    link: "",
    priority: 1,
    status: "published",
  });

  // Disclosure Management States
  const [disclosureFilter, setDisclosureFilter] = useState<string>("ALL");
  const [isDisclosureModalOpen, setIsDisclosureModalOpen] = useState(false);
  const [editingDisclosure, setEditingDisclosure] = useState<DisclosureDocument | null>(null);
  const [newCategoryInput, setNewCategoryInput] = useState("");
  const [showAddCategoryInput, setShowAddCategoryInput] = useState(false);

  const [disclosureFormData, setDisclosureFormData] = useState<DisclosureDocument>({
    id: "",
    title: "",
    category: "Statutory",
    url: "",
    fileSize: "1.5 MB",
    uploadDate: new Date().toISOString().split("T")[0],
    priority: 1,
    status: "published",
  });

  // Gallery Management States
  const [galleryFilter, setGalleryFilter] = useState<string>("ALL");
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<GalleryAlbum | null>(null);
  const [previewAlbum, setPreviewAlbum] = useState<GalleryAlbum | null>(null);
  const [customPhotoInput, setCustomPhotoInput] = useState("");

  const [albumFormData, setAlbumFormData] = useState<GalleryAlbum>({
    id: "",
    title: "",
    category: "Graduation",
    coverImage: "",
    description: "",
    photoCount: 0,
    photos: [],
    showOnHomepage: true,
    priority: 1,
    status: "published",
    date: new Date().toISOString().split("T")[0],
  });

  // COE Management States
  const [coeSubTab, setCoeSubTab] = useState<"circulartimetable" | "portals">("circulartimetable");
  const [isCoePortalModalOpen, setIsCoePortalModalOpen] = useState(false);
  const [editingCoePortal, setEditingCoePortal] = useState<CoePortalEntry | null>(null);

  const [coePortalFormData, setCoePortalFormData] = useState<CoePortalEntry>({
    id: "",
    title: "",
    url: "",
    category: "Regulations",
    priority: 1,
    status: "published",
  });

  // Authenticate user & load content
  useEffect(() => {
    fetch("/api/admin/auth-check")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) {
          router.push("/admin/login");
        } else {
          setUser(data.user);
          loadCMSContent();
        }
      })
      .catch(() => {
        router.push("/admin/login");
      });
  }, [router]);

  const loadCMSContent = async () => {
    try {
      const res = await fetch("/api/admin/content");
      const data = await res.json();
      setContent(data);
      if (data.leadership) {
        setLeadershipForm(data.leadership);
      }
      if (data.popupSettings) {
        setPopupForm(data.popupSettings);
      }
      if (data.quickLinksBar) {
        setQuickLinksForm(data.quickLinksBar);
      }
      setLoading(false);
    } catch (err) {
      setErrorMsg("Failed to load CMS content.");
      setLoading(false);
    }
  };

  const handleSaveSection = async (
    section: keyof Omit<SiteContent, "auditLogs">,
    newSectionData: any,
    changeDetails: string
  ) => {
    setSaving(true);
    setSaveSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section,
          data: newSectionData,
          changeDetails,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Failed to save changes.");
        setSaving(false);
        return;
      }

      setContent(data.content);
      if (data.content?.leadership) {
        setLeadershipForm(data.content.leadership);
      }
      if (data.content?.popupSettings) {
        setPopupForm(data.content.popupSettings);
      }
      if (data.content?.quickLinksBar) {
        setQuickLinksForm(data.content.quickLinksBar);
      }


      setSaveSuccessMsg(`Successfully saved ${String(section).toUpperCase()} changes!`);
      setSaving(false);
      setTimeout(() => setSaveSuccessMsg(null), 3500);
    } catch (err) {
      setErrorMsg("Failed to connect to backend server.");
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // --- CENTRAL MEDIA LIBRARY HELPER ---
  const getCentralMediaAssets = (): CentralMediaAsset[] => {
    if (!content) return [];
    const map = new Map<string, CentralMediaAsset>();

    const addAsset = (url: string, name: string, moduleName: string, size: string = "1.2 MB") => {
      if (!url || url.startsWith("#") || url.startsWith("javascript")) return;
      const isImage = Boolean(url.match(/\.(jpg|jpeg|png|webp|svg)/i) || url.startsWith("data:image"));
      const isPdf = Boolean(url.endsWith(".pdf") || url.includes("/uploads/") || url.includes("/documents/"));
      const assetType = isImage ? "image" : isPdf ? "pdf" : "link";

      if (map.has(url)) {
        const existing = map.get(url)!;
        existing.usageCount += 1;
        if (!existing.sourceModule.includes(moduleName)) {
          existing.sourceModule += `, ${moduleName}`;
        }
      } else {
        const assetName = name || url.split("/").pop() || "Media Asset";
        map.set(url, {
          id: `media-${map.size + 1}`,
          name: assetName,
          url,
          type: assetType,
          sourceModule: moduleName,
          fileSize: size,
          usageCount: 1,
        });
      }
    };

    content.disclosures?.forEach((d) => {
      addAsset(d.url, d.title, "Mandatory Disclosures", d.fileSize || "2.1 MB");
    });

    content.notices?.forEach((n) => {
      if (n.link) addAsset(n.link, n.title, "Notice Board", "1.5 MB");
    });

    content.coePortals?.forEach((p) => {
      if (p.url) addAsset(p.url, p.title, "COE Cell", "1.8 MB");
    });

    content.galleryAlbums?.forEach((a) => {
      if (a.coverImage) addAsset(a.coverImage, `${a.title} (Cover)`, "Gallery", "850 KB");
      a.photos?.forEach((pUrl, idx) => {
        if (pUrl !== a.coverImage) addAsset(pUrl, `${a.title} (Photo #${idx + 1})`, "Gallery", "650 KB");
      });
    });

    if (content.admissions?.brochurePdfUrl) {
      addAsset(content.admissions.brochurePdfUrl, "Official College E-Brochure 2026", "Admissions", "2.3 MB");
    }

    if (content.leadership?.correspondentPhoto) {
      addAsset(content.leadership.correspondentPhoto, "Correspondent Photo Card", "Leadership", "450 KB");
    }

    if (content.leadership?.principalPhoto) {
      addAsset(content.leadership.principalPhoto, "Principal Photo Card", "Leadership", "450 KB");
    }

    return Array.from(map.values());
  };

  const handleUnlinkMediaAsset = (asset: CentralMediaAsset) => {
    if (!confirm(`Are you sure you want to remove the media link "${asset.name}" across CMS references?`)) return;

    if (!content) return;

    const updatedDisclosures = content.disclosures.filter((d) => d.url !== asset.url);
    const updatedNotices = content.notices.map((n) => (n.link === asset.url ? { ...n, link: "" } : n));
    const updatedCoe = content.coePortals.filter((p) => p.url !== asset.url);

    handleSaveSection("disclosures", updatedDisclosures, `Unlinked media asset "${asset.name}" from central library`);
  };

  // --- LEADERSHIP & ABOUT US HANDLERS ---
  const handleSaveLeadership = (e: React.FormEvent) => {
    e.preventDefault();
    handleSaveSection(
      "leadership",
      leadershipForm,
      `Updated Correspondent & Principal profile cards and About Us Vision/Mission`
    );
  };

  // --- NOTICE BOARD / EXAM TIMETABLE HANDLERS ---
  const handleOpenAddNotice = (defaultCat: string = "Exam") => {
    const nextPriority = (content?.notices?.length || 0) + 1;
    setEditingNotice(null);
    setNoticeFormData({
      id: `not-${Date.now()}`,
      title: "",
      category: defaultCat,
      date: new Date().toISOString().split("T")[0],
      isNew: true,
      link: "",
      priority: nextPriority,
      status: "published",
    });
    setIsNoticeModalOpen(true);
  };

  const handleOpenEditNotice = (notice: NoticeItem) => {
    setEditingNotice(notice);
    setNoticeFormData({
      id: notice.id,
      title: notice.title,
      category: notice.category,
      date: notice.date,
      isNew: notice.isNew,
      link: notice.link || "",
      priority: notice.priority || 1,
      status: notice.status || "published",
    });
    setIsNoticeModalOpen(true);
  };

  const handleSaveNoticeForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;

    let updatedNotices = [...(content.notices || [])];

    if (editingNotice) {
      updatedNotices = updatedNotices.map((n) =>
        n.id === editingNotice.id ? { ...noticeFormData } : n
      );
    } else {
      updatedNotices.push({ ...noticeFormData });
    }

    updatedNotices.sort((a, b) => a.priority - b.priority);
    const actionText = editingNotice ? `Updated circular "${noticeFormData.title}"` : `Added new circular "${noticeFormData.title}"`;
    handleSaveSection("notices", updatedNotices, actionText);
    setIsNoticeModalOpen(false);
  };

  const handleDeleteNotice = (id: string, title: string) => {
    if (!content) return;
    if (!confirm(`Are you sure you want to delete the circular "${title}"?`)) return;

    const updatedNotices = content.notices.filter((n) => n.id !== id);
    handleSaveSection("notices", updatedNotices, `Deleted circular "${title}"`);
  };

  const handleToggleNoticeStatus = (notice: NoticeItem, newStatus: "published" | "draft" | "archived") => {
    if (!content) return;

    const updatedNotices = content.notices.map((n) =>
      n.id === notice.id ? { ...n, status: newStatus } : n
    );

    handleSaveSection("notices", updatedNotices, `Changed circular "${notice.title}" status to ${newStatus}`);
  };

  const handleToggleNoticeNewBadge = (notice: NoticeItem) => {
    if (!content) return;

    const updatedNotices = content.notices.map((n) =>
      n.id === notice.id ? { ...n, isNew: !n.isNew } : n
    );

    handleSaveSection("notices", updatedNotices, `Toggled NEW badge for "${notice.title}"`);
  };

  const handleMoveNoticePriority = (index: number, direction: "up" | "down") => {
    if (!content || !content.notices) return;

    const sorted = [...content.notices].sort((a, b) => a.priority - b.priority);
    const targetIdx = direction === "up" ? index - 1 : index + 1;

    if (targetIdx < 0 || targetIdx >= sorted.length) return;

    const tempP = sorted[index].priority;
    sorted[index].priority = sorted[targetIdx].priority;
    sorted[targetIdx].priority = tempP;

    sorted.sort((a, b) => a.priority - b.priority);
    handleSaveSection("notices", sorted, `Reordered circular priorities`);
  };

  // --- DISCLOSURE HANDLERS ---
  const handleOpenAddDisclosure = () => {
    const nextPriority = (content?.disclosures?.length || 0) + 1;
    setEditingDisclosure(null);
    setDisclosureFormData({
      id: `disc-${Date.now()}`,
      title: "",
      category: content?.disclosureCategories?.[0] || "Statutory",
      url: "",
      fileSize: "1.5 MB",
      uploadDate: new Date().toISOString().split("T")[0],
      priority: nextPriority,
      status: "published",
    });
    setIsDisclosureModalOpen(true);
  };

  const handleOpenEditDisclosure = (doc: DisclosureDocument) => {
    setEditingDisclosure(doc);
    setDisclosureFormData({
      id: doc.id,
      title: doc.title,
      category: doc.category,
      url: doc.url,
      fileSize: doc.fileSize || "1.0 MB",
      uploadDate: doc.uploadDate || new Date().toISOString().split("T")[0],
      priority: doc.priority || 1,
      status: doc.status || "published",
    });
    setIsDisclosureModalOpen(true);
  };

  const handleSaveDisclosureForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;

    let updatedDocs = [...(content.disclosures || [])];

    if (editingDisclosure) {
      updatedDocs = updatedDocs.map((d) =>
        d.id === editingDisclosure.id ? { ...disclosureFormData } : d
      );
    } else {
      updatedDocs.push({ ...disclosureFormData });
    }

    updatedDocs.sort((a, b) => a.priority - b.priority);
    const actionText = editingDisclosure
      ? `Updated disclosure "${disclosureFormData.title}"`
      : `Added disclosure document "${disclosureFormData.title}"`;
    handleSaveSection("disclosures", updatedDocs, actionText);
    setIsDisclosureModalOpen(false);
  };

  const handleDeleteDisclosure = (id: string, title: string) => {
    if (!content) return;
    if (!confirm(`Are you sure you want to delete the document "${title}"?`)) return;

    const updatedDocs = content.disclosures.filter((d) => d.id !== id);
    handleSaveSection("disclosures", updatedDocs, `Deleted disclosure "${title}"`);
  };

  const handleToggleDisclosureStatus = (doc: DisclosureDocument, newStatus: "published" | "draft" | "archived") => {
    if (!content) return;

    const updatedDocs = content.disclosures.map((d) =>
      d.id === doc.id ? { ...d, status: newStatus } : d
    );

    handleSaveSection("disclosures", updatedDocs, `Changed disclosure "${doc.title}" status to ${newStatus}`);
  };

  const handleMoveDisclosurePriority = (index: number, direction: "up" | "down") => {
    if (!content || !content.disclosures) return;

    const sorted = [...content.disclosures].sort((a, b) => a.priority - b.priority);
    const targetIdx = direction === "up" ? index - 1 : index + 1;

    if (targetIdx < 0 || targetIdx >= sorted.length) return;

    const tempP = sorted[index].priority;
    sorted[index].priority = sorted[targetIdx].priority;
    sorted[targetIdx].priority = tempP;

    sorted.sort((a, b) => a.priority - b.priority);
    handleSaveSection("disclosures", sorted, `Reordered disclosure document priorities`);
  };

  const handleAddNewCategory = () => {
    if (!newCategoryInput.trim() || !content) return;
    const catName = newCategoryInput.trim();
    if (content.disclosureCategories.includes(catName)) {
      alert("Category already exists!");
      return;
    }

    const updatedCategories = [...content.disclosureCategories, catName];
    handleSaveSection("disclosureCategories", updatedCategories, `Added new disclosure category "${catName}"`);
    setNewCategoryInput("");
    setShowAddCategoryInput(false);
    setDisclosureFormData({ ...disclosureFormData, category: catName });
  };

  // --- GALLERY HANDLERS ---
  const handleOpenAddAlbum = () => {
    const nextPriority = (content?.galleryAlbums?.length || 0) + 1;
    setEditingAlbum(null);
    setAlbumFormData({
      id: `alb-${Date.now()}`,
      title: "",
      category: "Graduation",
      coverImage: "/images/gallery/graduation-group.jpg",
      description: "",
      photoCount: 0,
      photos: [],
      showOnHomepage: true,
      priority: nextPriority,
      status: "published",
      date: new Date().toISOString().split("T")[0],
    });
    setIsGalleryModalOpen(true);
  };

  const handleOpenEditAlbum = (album: GalleryAlbum) => {
    setEditingAlbum(album);
    setAlbumFormData({
      id: album.id,
      title: album.title,
      category: album.category,
      coverImage: album.coverImage,
      description: album.description,
      photoCount: album.photoCount || album.photos.length,
      photos: [...(album.photos || [])],
      showOnHomepage: album.showOnHomepage,
      priority: album.priority || 1,
      status: album.status || "published",
      date: album.date || new Date().toISOString().split("T")[0],
    });
    setIsGalleryModalOpen(true);
  };

  const handleSaveAlbumForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;

    let updatedAlbums = [...(content.galleryAlbums || [])];

    const finalPhotos = albumFormData.photos.length > 0 ? albumFormData.photos : [albumFormData.coverImage];
    const finalCover = albumFormData.coverImage || finalPhotos[0];
    const finalCount = albumFormData.photoCount > 0 ? albumFormData.photoCount : finalPhotos.length;

    const payload: GalleryAlbum = {
      ...albumFormData,
      coverImage: finalCover,
      photos: finalPhotos,
      photoCount: finalCount,
    };

    if (editingAlbum) {
      updatedAlbums = updatedAlbums.map((a) => (a.id === editingAlbum.id ? payload : a));
    } else {
      updatedAlbums.push(payload);
    }

    updatedAlbums.sort((a, b) => a.priority - b.priority);
    const actionText = editingAlbum
      ? `Updated photo album "${albumFormData.title}"`
      : `Added photo album "${albumFormData.title}"`;
    handleSaveSection("galleryAlbums", updatedAlbums, actionText);
    setIsGalleryModalOpen(false);
  };

  const handleDeleteAlbum = (id: string, title: string) => {
    if (!content) return;
    if (!confirm(`Are you sure you want to delete the album "${title}"?`)) return;

    const updatedAlbums = content.galleryAlbums.filter((a) => a.id !== id);
    handleSaveSection("galleryAlbums", updatedAlbums, `Deleted photo album "${title}"`);
  };

  const handleToggleAlbumStatus = (album: GalleryAlbum, newStatus: "published" | "draft" | "archived") => {
    if (!content) return;

    const updatedAlbums = content.galleryAlbums.map((a) =>
      a.id === album.id ? { ...a, status: newStatus } : a
    );

    handleSaveSection("galleryAlbums", updatedAlbums, `Changed album "${album.title}" status to ${newStatus}`);
  };

  const handleToggleAlbumHomepage = (album: GalleryAlbum) => {
    if (!content) return;

    const updatedAlbums = content.galleryAlbums.map((a) =>
      a.id === album.id ? { ...a, showOnHomepage: !a.showOnHomepage } : a
    );

    handleSaveSection("galleryAlbums", updatedAlbums, `Toggled homepage visibility for "${album.title}"`);
  };

  const handleMoveAlbumPriority = (index: number, direction: "up" | "down") => {
    if (!content || !content.galleryAlbums) return;

    const sorted = [...content.galleryAlbums].sort((a, b) => a.priority - b.priority);
    const targetIdx = direction === "up" ? index - 1 : index + 1;

    if (targetIdx < 0 || targetIdx >= sorted.length) return;

    const tempP = sorted[index].priority;
    sorted[index].priority = sorted[targetIdx].priority;
    sorted[targetIdx].priority = tempP;

    sorted.sort((a, b) => a.priority - b.priority);
    handleSaveSection("galleryAlbums", sorted, `Reordered gallery album priorities`);
  };

  const handleBulkFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          const img = new window.Image();
          img.src = result;
          img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            const maxDim = 1200;
            let width = img.width;
            let height = img.height;

            if (width > height && width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }

            canvas.width = width;
            canvas.height = height;
            ctx?.drawImage(img, 0, 0, width, height);

            const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);

            setAlbumFormData((prev) => {
              const updatedPhotos = [...prev.photos, compressedDataUrl];
              return {
                ...prev,
                photos: updatedPhotos,
                coverImage: prev.coverImage || compressedDataUrl,
                photoCount: updatedPhotos.length,
              };
            });
          };
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddSinglePhotoUrl = () => {
    if (!customPhotoInput.trim()) return;
    const url = customPhotoInput.trim();
    setAlbumFormData((prev) => {
      const updatedPhotos = [...prev.photos, url];
      return {
        ...prev,
        photos: updatedPhotos,
        coverImage: prev.coverImage || url,
        photoCount: updatedPhotos.length,
      };
    });
    setCustomPhotoInput("");
  };

  const handleRemovePhotoFromAlbum = (index: number) => {
    setAlbumFormData((prev) => {
      const updated = prev.photos.filter((_, i) => i !== index);
      const newCover = updated.length > 0 ? (updated.includes(prev.coverImage) ? prev.coverImage : updated[0]) : "";
      return {
        ...prev,
        photos: updated,
        coverImage: newCover,
        photoCount: updated.length,
      };
    });
  };

  // --- COE PORTAL HANDLERS ---
  const handleOpenAddCoePortal = () => {
    const nextPriority = (content?.coePortals?.length || 0) + 1;
    setEditingCoePortal(null);
    setCoePortalFormData({
      id: `coe-p-${Date.now()}`,
      title: "",
      url: "",
      category: "Regulations",
      priority: nextPriority,
      status: "published",
    });
    setIsCoePortalModalOpen(true);
  };

  const handleOpenEditCoePortal = (portal: CoePortalEntry) => {
    setEditingCoePortal(portal);
    setCoePortalFormData({
      id: portal.id,
      title: portal.title,
      url: portal.url,
      category: portal.category || "Regulations",
      priority: portal.priority || 1,
      status: portal.status || "published",
    });
    setIsCoePortalModalOpen(true);
  };

  const handleSaveCoePortalForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;

    let updatedPortals = [...(content.coePortals || [])];

    if (editingCoePortal) {
      updatedPortals = updatedPortals.map((p) => (p.id === editingCoePortal.id ? { ...coePortalFormData } : p));
    } else {
      updatedPortals.push({ ...coePortalFormData });
    }

    updatedPortals.sort((a, b) => a.priority - b.priority);
    const actionText = editingCoePortal
      ? `Updated COE Portal link "${coePortalFormData.title}"`
      : `Added COE Portal link "${coePortalFormData.title}"`;
    handleSaveSection("coePortals", updatedPortals, actionText);
    setIsCoePortalModalOpen(false);
  };

  const handleDeleteCoePortal = (id: string, title: string) => {
    if (!content) return;
    if (!confirm(`Are you sure you want to delete the portal link "${title}"?`)) return;

    const updatedPortals = content.coePortals.filter((p) => p.id !== id);
    handleSaveSection("coePortals", updatedPortals, `Deleted COE portal link "${title}"`);
  };

  const handleToggleCoePortalStatus = (portal: CoePortalEntry, newStatus: "published" | "draft" | "archived") => {
    if (!content) return;

    const updatedPortals = content.coePortals.map((p) =>
      p.id === portal.id ? { ...p, status: newStatus } : p
    );

    handleSaveSection("coePortals", updatedPortals, `Changed COE portal "${portal.title}" status to ${newStatus}`);
  };

  const handleMoveCoePortalPriority = (index: number, direction: "up" | "down") => {
    if (!content || !content.coePortals) return;

    const sorted = [...content.coePortals].sort((a, b) => a.priority - b.priority);
    const targetIdx = direction === "up" ? index - 1 : index + 1;

    if (targetIdx < 0 || targetIdx >= sorted.length) return;

    const tempP = sorted[index].priority;
    sorted[index].priority = sorted[targetIdx].priority;
    sorted[targetIdx].priority = tempP;

    sorted.sort((a, b) => a.priority - b.priority);
    handleSaveSection("coePortals", sorted, `Reordered COE portal priorities`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
        <RefreshCw className="w-8 h-8 text-sky-400 animate-spin mb-3" />
        <p className="text-xs font-mono text-slate-400">Verifying Super Admin Session...</p>
      </div>
    );
  }

  // Filtered Lists
  const allNoticesSorted = (content?.notices || []).slice().sort((a, b) => a.priority - b.priority);
  const displayNotices = allNoticesSorted.filter((n) => {
    if (noticeFilter === "ALL") return true;
    if (noticeFilter === "PUBLISHED") return !n.status || n.status === "published";
    if (noticeFilter === "DRAFT") return n.status === "draft";
    if (noticeFilter === "ARCHIVED") return n.status === "archived";
    return n.category.toUpperCase() === noticeFilter;
  });

  const examNoticesFiltered = allNoticesSorted.filter((n) => n.category === "Exam" || n.category === "Academic");

  const allDisclosuresSorted = (content?.disclosures || []).slice().sort((a, b) => a.priority - b.priority);
  const displayDisclosures = allDisclosuresSorted.filter((d) => {
    if (disclosureFilter === "ALL") return true;
    if (disclosureFilter === "PUBLISHED") return !d.status || d.status === "published";
    if (disclosureFilter === "DRAFT") return d.status === "draft";
    if (disclosureFilter === "ARCHIVED") return d.status === "archived";
    return d.category === disclosureFilter;
  });

  const allAlbumsSorted = (content?.galleryAlbums || []).slice().sort((a, b) => a.priority - b.priority);
  const displayAlbums = allAlbumsSorted.filter((a) => {
    if (galleryFilter === "ALL") return true;
    if (galleryFilter === "HOMEPAGE") return a.showOnHomepage;
    if (galleryFilter === "PUBLISHED") return !a.status || a.status === "published";
    if (galleryFilter === "DRAFT") return a.status === "draft";
    if (galleryFilter === "ARCHIVED") return a.status === "archived";
    return a.category.toUpperCase() === galleryFilter.toUpperCase();
  });

  const allCoePortalsSorted = (content?.coePortals || []).slice().sort((a, b) => a.priority - b.priority);

  // Central Media Assets List
  const centralMediaAssets = getCentralMediaAssets();
  const filteredMediaAssets = centralMediaAssets.filter((asset) => {
    const matchesSearch = asset.name.toLowerCase().includes(mediaSearchQuery.toLowerCase()) || asset.url.toLowerCase().includes(mediaSearchQuery.toLowerCase()) || asset.sourceModule.toLowerCase().includes(mediaSearchQuery.toLowerCase());
    const matchesType = mediaTypeFilter === "ALL" || asset.type === mediaTypeFilter;
    return matchesSearch && matchesType;
  });

  // Audit Logs Filtered
  const filteredAuditLogs = (content?.auditLogs || []).filter((log) => {
    if (!auditSearchQuery.trim()) return true;
    const q = auditSearchQuery.toLowerCase();
    return (
      log.details.toLowerCase().includes(q) ||
      log.section.toLowerCase().includes(q) ||
      log.author.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between">
      {/* Top Navbar Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md px-4 md:px-8 py-3.5 sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <Image
            src="/images/logo-seal.png"
            alt="Al-Ameen Engineering College Crest Logo"
            width={40}
            height={40}
            className="w-9 h-9 object-contain"
          />
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-algerian text-2xl font-black tracking-[0.14em] uppercase block leading-none select-none drop-shadow-md">
                <span className="text-white">A</span>
                <span className="text-sky-400">E</span>
                <span className="text-white">C</span>
              </span>
              <span className="text-[9px] bg-sky-500/20 text-sky-300 font-mono px-2 py-0.5 rounded font-bold border border-sky-400/30 uppercase">
                SUPER ADMIN CMS PORTAL
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono block mt-1">
              Logged in as: <strong className="text-sky-400">{user?.email || "geetorus@gmail.com"}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-sky-400" />
            <span>Preview Live Site</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <button
            onClick={handleLogout}
            className="bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-white text-xs font-semibold px-3.5 py-2 rounded-xl border border-rose-800/80 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        {/* Sidebar Navigation */}
        <aside className="space-y-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-3 mb-2">
            CMS Content Sections
          </div>

          <button
            onClick={() => setActiveTab("leadership")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "leadership"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <UserCheck className="w-4 h-4 text-emerald-300" /> Leadership &amp; About Us
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("coe")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "coe"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-sky-300" /> COE Exam Cell Module
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("gallery")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "gallery"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Camera className="w-4 h-4 text-purple-300" /> Photo &amp; Media Gallery
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("disclosures")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "disclosures"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300" /> Mandatory Disclosures
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("notices")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "notices"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-amber-300" /> Notice Board Module
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("popup")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "popup"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-300" /> Homepage Popup / Brochure
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("quickLinks")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "quickLinks"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Link2 className="w-4 h-4 text-purple-300" /> Quick Links Bar Manager
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("nptel")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "nptel"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-amber-400" /> NPTEL Certificate Records
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("conference")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "conference"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-purple-300" /> International Conference 2025
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>



          <button
            onClick={() => setActiveTab("media")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "media"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >

            <span className="flex items-center gap-2.5">
              <FolderArchive className="w-4 h-4 text-teal-300" /> Central Media Library
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-3 pt-3 mb-2">
            Institutional Settings
          </div>

          <button
            onClick={() => setActiveTab("homepage")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "homepage"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <LayoutDashboard className="w-4 h-4 text-sky-300" /> Homepage &amp; Stats
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("admissions")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "admissions"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <GraduationCap className="w-4 h-4 text-amber-300" /> Admissions Portal
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("departments")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "departments"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-emerald-300" /> Departments &amp; Seats
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("placements")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "placements"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Award className="w-4 h-4 text-purple-300" /> Placements &amp; Stats
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("contact")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "contact"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sky-300" /> Footer &amp; Contact Info
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab("audit")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "audit"
                ? "bg-sky-600 text-white shadow-md"
                : "bg-slate-900/60 text-slate-300 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <History className="w-4 h-4 text-amber-400" /> Audit Log &amp; History
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>
        </aside>

        {/* Workspace Panel */}
        <section className="bg-slate-900/90 rounded-3xl border border-slate-800 p-6 md:p-8 shadow-2xl">
          {/* Notifications */}
          {saveSuccessMsg && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2.5 font-medium"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{saveSuccessMsg}</span>
            </motion.div>
          )}

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center gap-2.5 font-medium"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* TAB: CENTRAL MEDIA LIBRARY */}
          {activeTab === "media" && content && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                      Central Cross-Module Media Library
                    </h2>
                    <span className="bg-teal-950 text-teal-300 border border-teal-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      {centralMediaAssets.length} Assets Registered
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Searchable repository of all PDF documents, circular attachments, and photo assets across every CMS module.
                  </p>
                </div>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex items-center gap-4 text-xs shrink-0">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-teal-400" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Estimated Storage</span>
                      <strong className="text-white font-mono text-xs">~24.8 MB Total</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={mediaSearchQuery}
                    onChange={(e) => setMediaSearchQuery(e.target.value)}
                    placeholder="Search files by title, URL, or module (e.g. NAAC, Graduation, COE)..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-white text-xs focus:border-teal-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                  <span className="text-[11px] text-slate-400 font-bold uppercase mr-1">Type:</span>
                  {[
                    { id: "ALL", label: "All Files" },
                    { id: "pdf", label: "PDF Documents" },
                    { id: "image", label: "Images" },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setMediaTypeFilter(filter.id as any)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase transition-colors cursor-pointer ${
                        mediaTypeFilter === filter.id
                          ? "bg-teal-600 text-white shadow-xs"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Media Asset List */}
              <div className="space-y-3">
                {filteredMediaAssets.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                    No media assets match search criteria.
                  </div>
                ) : (
                  filteredMediaAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-teal-400 shrink-0 mt-0.5">
                          {asset.type === "pdf" ? (
                            <FileText className="w-5 h-5 text-amber-400" />
                          ) : asset.type === "image" ? (
                            <ImageIcon className="w-5 h-5 text-purple-400" />
                          ) : (
                            <ExternalLink className="w-5 h-5 text-sky-400" />
                          )}
                        </div>

                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap text-xs">
                            <span className="bg-teal-950 text-teal-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-teal-800/80">
                              Module: {asset.sourceModule}
                            </span>
                            <span className="text-[10px] bg-slate-900 text-slate-400 font-mono px-2 py-0.5 rounded border border-slate-800">
                              Usage Count: {asset.usageCount} Ref{asset.usageCount > 1 ? "s" : ""}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">{asset.fileSize}</span>
                          </div>

                          <h3 className="font-heading font-extrabold text-sm text-white truncate">
                            {asset.name}
                          </h3>

                          <span className="text-[11px] text-sky-400/90 font-mono truncate max-w-xl block">
                            {asset.url}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <a
                          href={asset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors font-mono"
                        >
                          <Eye className="w-3.5 h-3.5 text-sky-400" />
                          <span>Open File</span>
                        </a>

                        <button
                          onClick={() => handleUnlinkMediaAsset(asset)}
                          className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800/80 text-xs transition-colors cursor-pointer"
                          title="Unlink Asset from References"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB: LEADERSHIP & ABOUT US MANAGEMENT */}
          {activeTab === "leadership" && content && (
            <form onSubmit={handleSaveLeadership} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                      Leadership Profiles &amp; About Us Manager
                    </h2>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                      About Us Portal
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Edit Correspondent and Principal profile cards, photos, quoted statements, and institutional Vision/Mission.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-shimmer bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer shrink-0"
                >
                  <Save className="w-4 h-4 text-amber-300" />
                  <span>Save Leadership Profile Edits</span>
                </button>
              </div>

              {/* Status Note: Shared Disclosures Confirmation */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs flex items-center justify-between gap-3 text-slate-300">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
                  <div>
                    <strong className="text-white font-heading">Institutional Statutory Documents Integration:</strong>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      The "Institutional Statutory Documents" grid on the About Us page pulls dynamically from the shared Mandatory Disclosures store ({content.disclosures.length} active documents). No separate upload flow required.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab("disclosures")}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-sky-300 rounded-xl border border-slate-700 font-mono text-[11px] shrink-0 transition-colors cursor-pointer"
                >
                  Manage Disclosures →
                </button>
              </div>

              {/* Status Toggle Bar */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4 text-xs">
                <span className="font-bold text-slate-200">Publication Status for Profile Cards &amp; About Us Edits:</span>
                <select
                  value={leadershipForm.status || "published"}
                  onChange={(e) => setLeadershipForm({ ...leadershipForm, status: e.target.value as any })}
                  className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono text-xs focus:border-emerald-500 focus:outline-none"
                >
                  <option value="published">Published (Live on Website)</option>
                  <option value="draft">Draft (Private Admin Only)</option>
                  <option value="archived">Archived (Unpublished)</option>
                </select>
              </div>

              {/* Correspondent Profile Section */}
              <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-sky-400" /> Correspondent Profile Card
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Correspondent Name *</label>
                    <input
                      required
                      type="text"
                      value={leadershipForm.correspondentName}
                      onChange={(e) => setLeadershipForm({ ...leadershipForm, correspondentName: e.target.value })}
                      placeholder="e.g. Al-Haj A.M.S. Abdul Khader"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-bold text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Designation Title *</label>
                    <input
                      required
                      type="text"
                      value={leadershipForm.correspondentTitle}
                      onChange={(e) => setLeadershipForm({ ...leadershipForm, correspondentTitle: e.target.value })}
                      placeholder="e.g. Correspondent &amp; Managing Trustee"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-300 text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5 text-xs">Profile Photo URL / Path</label>
                  <input
                    type="text"
                    value={leadershipForm.correspondentPhoto}
                    onChange={(e) => setLeadershipForm({ ...leadershipForm, correspondentPhoto: e.target.value })}
                    placeholder="e.g. /images/logo-seal.png or /images/leadership/correspondent.jpg"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sky-300 font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5 text-xs">Correspondent Quoted Message Statement *</label>
                  <textarea
                    required
                    rows={3}
                    value={leadershipForm.correspondentQuote}
                    onChange={(e) => setLeadershipForm({ ...leadershipForm, correspondentQuote: e.target.value })}
                    placeholder="Official inspirational message to students, faculty, and stakeholders..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Principal Profile Section */}
              <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-400" /> Principal Profile Card
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Principal Name *</label>
                    <input
                      required
                      type="text"
                      value={leadershipForm.principalName}
                      onChange={(e) => setLeadershipForm({ ...leadershipForm, principalName: e.target.value })}
                      placeholder="e.g. Dr. A.M.J. Md. Zubair Rahman"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-bold text-xs focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Designation Title *</label>
                    <input
                      required
                      type="text"
                      value={leadershipForm.principalTitle}
                      onChange={(e) => setLeadershipForm({ ...leadershipForm, principalTitle: e.target.value })}
                      placeholder="e.g. Principal &amp; Academic Head"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-300 text-xs focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5 text-xs">Profile Photo URL / Path</label>
                  <input
                    type="text"
                    value={leadershipForm.principalPhoto}
                    onChange={(e) => setLeadershipForm({ ...leadershipForm, principalPhoto: e.target.value })}
                    placeholder="e.g. /images/logo-seal.png or /images/leadership/principal.jpg"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-amber-300 font-mono text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5 text-xs">Principal Quoted Message Statement *</label>
                  <textarea
                    required
                    rows={3}
                    value={leadershipForm.principalQuote}
                    onChange={(e) => setLeadershipForm({ ...leadershipForm, principalQuote: e.target.value })}
                    placeholder="Official academic address highlighting autonomous curriculum, research, and placements..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Vision & Mission Section */}
              <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" /> Institutional Vision &amp; Mission Statements
                </h3>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5 text-xs">Institutional Vision Statement *</label>
                  <textarea
                    required
                    rows={2}
                    value={leadershipForm.visionText}
                    onChange={(e) => setLeadershipForm({ ...leadershipForm, visionText: e.target.value })}
                    placeholder="To create a center of academic excellence in engineering education..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-slate-300 font-bold text-xs">Mission Points</label>
                  {leadershipForm.missionPoints.map((pt, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={pt}
                        onChange={(e) => {
                          const updated = [...leadershipForm.missionPoints];
                          updated[idx] = e.target.value;
                          setLeadershipForm({ ...leadershipForm, missionPoints: updated });
                        }}
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-white text-xs focus:border-emerald-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = leadershipForm.missionPoints.filter((_, i) => i !== idx);
                          setLeadershipForm({ ...leadershipForm, missionPoints: updated });
                        }}
                        className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800/80 text-xs transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      setLeadershipForm({
                        ...leadershipForm,
                        missionPoints: [...leadershipForm.missionPoints, "New institutional mission objective..."],
                      })
                    }
                    className="mt-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
                  >
                    + Add Mission Point
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* TAB: COE EXAM CELL MANAGEMENT */}
          {activeTab === "coe" && content && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                      Controller of Examinations (COE) Cell Manager
                    </h2>
                    <span className="bg-sky-950 text-sky-400 border border-sky-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      COE Exam Portal
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage end-semester exam timetables, academic circulars, regulations, and COE Quick Portal entries.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {coeSubTab === "circulartimetable" ? (
                    <button
                      onClick={() => handleOpenAddNotice("Exam")}
                      className="btn-shimmer bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-amber-300" />
                      <span>Add Exam Circular / Timetable</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleOpenAddCoePortal}
                      className="btn-shimmer bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-amber-300" />
                      <span>Add COE Quick Portal Link</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Workspace Sub-Tabs */}
              <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800 text-xs">
                <button
                  onClick={() => setCoeSubTab("circulartimetable")}
                  className={`flex-1 py-2 px-4 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                    coeSubTab === "circulartimetable"
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  📅 Exam Circulars &amp; Timetables ({examNoticesFiltered.length})
                </button>
                <button
                  onClick={() => setCoeSubTab("portals")}
                  className={`flex-1 py-2 px-4 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                    coeSubTab === "portals"
                      ? "bg-sky-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  🔗 COE Quick Portals &amp; Regulations ({allCoePortalsSorted.length})
                </button>
              </div>

              {/* SUB-TAB 1: EXAM CIRCULARS & TIMETABLES */}
              {coeSubTab === "circulartimetable" && (
                <div className="space-y-3">
                  {examNoticesFiltered.length === 0 ? (
                    <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                      No exam timetables or circulars found. Click "Add Exam Circular / Timetable" to create one.
                    </div>
                  ) : (
                    examNoticesFiltered.map((notice, index) => {
                      const originalIndex = allNoticesSorted.findIndex((n) => n.id === notice.id);
                      const isFirst = originalIndex === 0;
                      const isLast = originalIndex === allNoticesSorted.length - 1;

                      return (
                        <div
                          key={notice.id}
                          className={`p-4 rounded-2xl border transition-all ${
                            notice.status === "archived"
                              ? "bg-slate-950/40 border-slate-800/60 opacity-60"
                              : notice.status === "draft"
                              ? "bg-slate-950 border-amber-900/60"
                              : "bg-slate-950 border-slate-800 hover:border-sky-500/50"
                          }`}
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="flex flex-col items-center justify-center bg-slate-900 rounded-lg p-1 border border-slate-800 shrink-0 mt-0.5">
                                <button
                                  disabled={isFirst}
                                  onClick={() => handleMoveNoticePriority(originalIndex, "up")}
                                  className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                                  title="Move Priority Up"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <span className="text-[10px] font-mono font-bold text-sky-400 my-0.5">
                                  #{notice.priority || originalIndex + 1}
                                </span>
                                <button
                                  disabled={isLast}
                                  onClick={() => handleMoveNoticePriority(originalIndex, "down")}
                                  className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                                  title="Move Priority Down"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="space-y-1.5 flex-1">
                                <div className="flex items-center gap-2 flex-wrap text-xs">
                                  <button
                                    onClick={() => handleToggleNoticeNewBadge(notice)}
                                    className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] uppercase transition-colors cursor-pointer ${
                                      notice.isNew
                                        ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                                        : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                                    }`}
                                  >
                                    {notice.isNew ? "NEW BADGE ON" : "+ ADD NEW"}
                                  </button>

                                  <span className="bg-sky-950 text-sky-400 text-[10px] font-semibold px-2.5 py-0.5 rounded border border-sky-800/80">
                                    {notice.category}
                                  </span>

                                  <span
                                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                                      notice.status === "published" || !notice.status
                                        ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                                        : notice.status === "draft"
                                        ? "bg-amber-950 text-amber-300 border-amber-800"
                                        : "bg-slate-800 text-slate-400 border-slate-700"
                                    }`}
                                  >
                                    {notice.status || "published"}
                                  </span>

                                  <span className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
                                    <Calendar className="w-3 h-3 text-slate-500" /> {notice.date}
                                  </span>
                                </div>

                                <h3 className="font-heading font-extrabold text-sm text-white leading-snug">
                                  {notice.title}
                                </h3>

                                {notice.link && (
                                  <span className="text-[11px] text-sky-400/90 font-mono truncate max-w-lg block">
                                    Target PDF: {notice.link}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                              <button
                                onClick={() => handleOpenEditNotice(notice)}
                                className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                                <span className="hidden sm:inline">Edit</span>
                              </button>

                              {notice.status === "archived" ? (
                                <button
                                  onClick={() => handleToggleNoticeStatus(notice, "published")}
                                  className="px-2.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 rounded-xl border border-emerald-800 text-xs font-semibold transition-colors cursor-pointer"
                                >
                                  Publish
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleToggleNoticeStatus(notice, "archived")}
                                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                                >
                                  Archive
                                </button>
                              )}

                              <button
                                onClick={() => handleDeleteNotice(notice.id, notice.title)}
                                className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800/80 text-xs transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {/* SUB-TAB 2: COE QUICK PORTALS & REGULATIONS */}
              {coeSubTab === "portals" && (
                <div className="space-y-3">
                  {allCoePortalsSorted.length === 0 ? (
                    <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                      No quick portals found. Click "Add COE Quick Portal Link" above to create one.
                    </div>
                  ) : (
                    allCoePortalsSorted.map((portal, index) => {
                      const isFirst = index === 0;
                      const isLast = index === allCoePortalsSorted.length - 1;

                      return (
                        <div
                          key={portal.id}
                          className={`p-4 rounded-2xl border transition-all ${
                            portal.status === "archived"
                              ? "bg-slate-950/40 border-slate-800/60 opacity-60"
                              : portal.status === "draft"
                              ? "bg-slate-950 border-amber-900/60"
                              : "bg-slate-950 border-slate-800 hover:border-emerald-500/50"
                          }`}
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="flex flex-col items-center justify-center bg-slate-900 rounded-lg p-1 border border-slate-800 shrink-0 mt-0.5">
                                <button
                                  disabled={isFirst}
                                  onClick={() => handleMoveCoePortalPriority(index, "up")}
                                  className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                                  title="Move Priority Up"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <span className="text-[10px] font-mono font-bold text-emerald-400 my-0.5">
                                  #{portal.priority || index + 1}
                                </span>
                                <button
                                  disabled={isLast}
                                  onClick={() => handleMoveCoePortalPriority(index, "down")}
                                  className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                                  title="Move Priority Down"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="space-y-1.5 flex-1">
                                <div className="flex items-center gap-2 flex-wrap text-xs">
                                  <span className="bg-emerald-950 text-emerald-400 text-[10px] font-semibold px-2.5 py-0.5 rounded border border-emerald-800/80">
                                    {portal.category || "Regulations"}
                                  </span>

                                  <span
                                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                                      portal.status === "published" || !portal.status
                                        ? "bg-emerald-950 text-emerald-300 border-emerald-800"
                                        : portal.status === "draft"
                                        ? "bg-amber-950 text-amber-300 border-amber-800"
                                        : "bg-slate-800 text-slate-400 border-slate-700"
                                    }`}
                                  >
                                    {portal.status || "published"}
                                  </span>
                                </div>

                                <h3 className="font-heading font-extrabold text-sm text-white leading-snug">
                                  {portal.title}
                                </h3>

                                <span className="text-[11px] text-sky-400/90 font-mono truncate max-w-lg block">
                                  URL: {portal.url}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                              <a
                                href={portal.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                                <span className="hidden sm:inline font-mono">Test Link</span>
                              </a>

                              <button
                                onClick={() => handleOpenEditCoePortal(portal)}
                                className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                                <span className="hidden sm:inline">Edit</span>
                              </button>

                              {portal.status === "archived" ? (
                                <button
                                  onClick={() => handleToggleCoePortalStatus(portal, "published")}
                                  className="px-2.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 rounded-xl border border-emerald-800 text-xs font-semibold transition-colors cursor-pointer"
                                >
                                  Publish
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleToggleCoePortalStatus(portal, "archived")}
                                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                                >
                                  Archive
                                </button>
                              )}

                              <button
                                onClick={() => handleDeleteCoePortal(portal.id, portal.title)}
                                className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800/80 text-xs transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: GALLERY MANAGEMENT */}
          {activeTab === "gallery" && content && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                      Photo Albums &amp; Campus Moments Manager
                    </h2>
                    <span className="bg-purple-950 text-purple-300 border border-purple-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      {content.galleryAlbums.length} Albums
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage photo albums, bulk upload images with automatic compression, and control Homepage Carousel visibility.
                  </p>
                </div>

                <button
                  onClick={handleOpenAddAlbum}
                  className="btn-shimmer bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4 text-amber-300" />
                  <span>Create Photo Album</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-400 font-bold uppercase mr-1">Filter:</span>
                  {[
                    { id: "ALL", label: "All Albums" },
                    { id: "HOMEPAGE", label: "★ Homepage Carousel" },
                    { id: "PUBLISHED", label: "Published" },
                    { id: "DRAFT", label: "Drafts" },
                    { id: "GRADUATION", label: "Graduation" },
                    { id: "ACADEMICS", label: "Academics" },
                    { id: "SPORTS", label: "Sports" },
                    { id: "CULTURAL", label: "Cultural" },
                    { id: "NSS", label: "NSS" },
                    { id: "CAMPUS INFRASTRUCTURE", label: "Infrastructure" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setGalleryFilter(tab.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase transition-colors cursor-pointer ${
                        galleryFilter === tab.id
                          ? "bg-purple-600 text-white shadow-xs"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <span className="text-[11px] text-slate-500 font-mono">
                  Showing {displayAlbums.length} of {content.galleryAlbums.length} albums
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {displayAlbums.length === 0 ? (
                  <div className="col-span-full p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                    No photo albums found matching filter. Click "Create Photo Album" above to create one.
                  </div>
                ) : (
                  displayAlbums.map((album, index) => {
                    const originalIndex = allAlbumsSorted.findIndex((a) => a.id === album.id);
                    const isFirst = originalIndex === 0;
                    const isLast = originalIndex === allAlbumsSorted.length - 1;

                    return (
                      <div
                        key={album.id}
                        className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                          album.status === "archived"
                            ? "bg-slate-950/40 border-slate-800/60 opacity-60"
                            : album.status === "draft"
                            ? "bg-slate-950 border-amber-900/60"
                            : "bg-slate-950 border-slate-800 hover:border-purple-500/50"
                        }`}
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex flex-col items-center justify-center bg-slate-900 rounded-lg p-1 border border-slate-800 shrink-0 mt-0.5">
                            <button
                              disabled={isFirst}
                              onClick={() => handleMoveAlbumPriority(originalIndex, "up")}
                              className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                              title="Move Priority Up"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-[10px] font-mono font-bold text-purple-400 my-0.5">
                              #{album.priority || originalIndex + 1}
                            </span>
                            <button
                              disabled={isLast}
                              onClick={() => handleMoveAlbumPriority(originalIndex, "down")}
                              className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                              title="Move Priority Down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-slate-800">
                            <Image
                              src={album.coverImage}
                              alt={album.title}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="space-y-1.5 flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap text-xs">
                              <span className="bg-purple-950 text-purple-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-purple-800/80">
                                {album.category}
                              </span>

                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                                  album.status === "published" || !album.status
                                    ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                                    : album.status === "draft"
                                    ? "bg-amber-950 text-amber-300 border-amber-800"
                                    : "bg-slate-800 text-slate-400 border-slate-700"
                                }`}
                              >
                                {album.status || "published"}
                              </span>

                              <button
                                onClick={() => handleToggleAlbumHomepage(album)}
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                                  album.showOnHomepage
                                    ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                                    : "bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300"
                                }`}
                              >
                                {album.showOnHomepage ? "★ Homepage ON" : "★ Homepage OFF"}
                              </button>
                            </div>

                            <h3 className="font-heading font-extrabold text-sm text-white truncate">
                              {album.title}
                            </h3>

                            <p className="text-[11px] text-slate-400 line-clamp-1">
                              {album.description || "No description provided."}
                            </p>

                            <span className="text-[10px] text-slate-500 font-mono block">
                              {album.photoCount || album.photos?.length || 0} Photos • Created {album.date}
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                          <button
                            onClick={() => setPreviewAlbum(album)}
                            className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-sky-400" />
                            <span>Preview</span>
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleOpenEditAlbum(album)}
                              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-amber-400 rounded-lg border border-slate-800 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>

                            {album.status === "archived" ? (
                              <button
                                onClick={() => handleToggleAlbumStatus(album, "published")}
                                className="px-2.5 py-1 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 rounded-lg border border-emerald-800 text-[11px] font-semibold transition-colors cursor-pointer"
                              >
                                Publish
                              </button>
                            ) : (
                              <button
                                onClick={() => handleToggleAlbumStatus(album, "archived")}
                                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                              >
                                Archive
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteAlbum(album.id, album.title)}
                              className="p-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-lg border border-rose-800/80 text-[11px] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB: MANDATORY DISCLOSURES */}
          {activeTab === "disclosures" && content && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                      Institutional Mandatory Disclosures Manager
                    </h2>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      {content.disclosures.length} Documents
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Shared single source of truth for Homepage Sidebar, About Us Statutory Grid, and Footer Downloads.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setShowAddCategoryInput(!showAddCategoryInput)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FolderPlus className="w-4 h-4 text-sky-400" />
                    <span>+ New Category</span>
                  </button>

                  <button
                    onClick={handleOpenAddDisclosure}
                    className="btn-shimmer bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-amber-300" />
                    <span>Add Disclosure Document</span>
                  </button>
                </div>
              </div>

              {showAddCategoryInput && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3"
                >
                  <FolderPlus className="w-4 h-4 text-sky-400 shrink-0" />
                  <input
                    type="text"
                    value={newCategoryInput}
                    onChange={(e) => setNewCategoryInput(e.target.value)}
                    placeholder="Enter new document category name (e.g. NIRF Rankings 2026)"
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                  <button
                    onClick={handleAddNewCategory}
                    className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Save Category
                  </button>
                </motion.div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-400 font-bold uppercase mr-1">Category Filter:</span>
                  <button
                    onClick={() => setDisclosureFilter("ALL")}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase transition-colors cursor-pointer ${
                      disclosureFilter === "ALL"
                        ? "bg-sky-600 text-white shadow-xs"
                        : "text-slate-400 hover:text-white hover:bg-slate-900"
                    }`}
                  >
                    All Docs ({content.disclosures.length})
                  </button>

                  {(content.disclosureCategories || []).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setDisclosureFilter(cat)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase transition-colors cursor-pointer ${
                        disclosureFilter === cat
                          ? "bg-sky-600 text-white shadow-xs"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <span className="text-[11px] text-slate-500 font-mono">
                  Synced to 3 Public Locations
                </span>
              </div>

              <div className="space-y-3">
                {displayDisclosures.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                    No disclosure documents found matching filter. Click "Add Disclosure Document" above to create one.
                  </div>
                ) : (
                  displayDisclosures.map((doc, index) => {
                    const originalIndex = allDisclosuresSorted.findIndex((d) => d.id === doc.id);
                    const isFirst = originalIndex === 0;
                    const isLast = originalIndex === allDisclosuresSorted.length - 1;

                    return (
                      <div
                        key={doc.id}
                        className={`p-4 rounded-2xl border transition-all ${
                          doc.status === "archived"
                            ? "bg-slate-950/40 border-slate-800/60 opacity-60"
                            : doc.status === "draft"
                            ? "bg-slate-950 border-amber-900/60"
                            : "bg-slate-950 border-slate-800 hover:border-emerald-500/50"
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="flex flex-col items-center justify-center bg-slate-900 rounded-lg p-1 border border-slate-800 shrink-0 mt-0.5">
                              <button
                                disabled={isFirst}
                                onClick={() => handleMoveDisclosurePriority(originalIndex, "up")}
                                className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-[10px] font-mono font-bold text-emerald-400 my-0.5">
                                #{doc.priority || originalIndex + 1}
                              </span>
                              <button
                                disabled={isLast}
                                onClick={() => handleMoveDisclosurePriority(originalIndex, "down")}
                                className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2 flex-wrap text-xs">
                                <span className="bg-emerald-950 text-emerald-400 text-[10px] font-semibold px-2.5 py-0.5 rounded border border-emerald-800/80">
                                  {doc.category}
                                </span>

                                <span
                                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                                    doc.status === "published" || !doc.status
                                      ? "bg-emerald-950 text-emerald-300 border-emerald-800"
                                      : doc.status === "draft"
                                      ? "bg-amber-950 text-amber-300 border-amber-800"
                                      : "bg-slate-800 text-slate-400 border-slate-700"
                                  }`}
                                >
                                  {doc.status || "published"}
                                </span>

                                {doc.fileSize && (
                                  <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                                    <HardDrive className="w-3 h-3 text-slate-500" /> {doc.fileSize}
                                  </span>
                                )}

                                {doc.uploadDate && (
                                  <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-slate-500" /> {doc.uploadDate}
                                  </span>
                                )}
                              </div>

                              <h3 className="font-heading font-extrabold text-sm text-white leading-snug">
                                {doc.title}
                              </h3>

                              <span className="text-[11px] text-sky-400/90 font-mono truncate max-w-lg block">
                                Document URL: {doc.url}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                            <a
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors"
                            >
                              <Download className="w-3.5 h-3.5 text-amber-400" />
                              <span className="hidden sm:inline font-mono">Open PDF</span>
                            </a>

                            <button
                              onClick={() => handleOpenEditDisclosure(doc)}
                              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                              <span className="hidden sm:inline">Edit</span>
                            </button>

                            {doc.status === "archived" ? (
                              <button
                                onClick={() => handleToggleDisclosureStatus(doc, "published")}
                                className="px-2.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 rounded-xl border border-emerald-800 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                Publish
                              </button>
                            ) : (
                              <button
                                onClick={() => handleToggleDisclosureStatus(doc, "archived")}
                                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                Archive
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteDisclosure(doc.id, doc.title)}
                              className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800/80 text-xs transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB: NOTICE BOARD MANAGEMENT */}
          {activeTab === "notices" && content && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                      Notice Board Circulars Manager
                    </h2>
                    <span className="bg-sky-950 text-sky-400 border border-sky-800 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      {content.notices.length} Circulars
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Add, edit, reorder, archive, or publish official notices visible live on the homepage Notice Board.
                  </p>
                </div>

                <button
                  onClick={() => handleOpenAddNotice("Academic")}
                  className="btn-shimmer bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4 text-amber-300" />
                  <span>Add New Circular</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-400 font-bold uppercase mr-1">Filter:</span>
                  {[
                    { id: "ALL", label: "All Notices" },
                    { id: "PUBLISHED", label: "Published" },
                    { id: "DRAFT", label: "Drafts" },
                    { id: "ARCHIVED", label: "Archived" },
                    { id: "GRADUATION", label: "Graduation" },
                    { id: "ACADEMIC", label: "Academic" },
                    { id: "EXAM", label: "Exam" },
                    { id: "GENERAL", label: "General" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setNoticeFilter(tab.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase transition-colors cursor-pointer ${
                        noticeFilter === tab.id
                          ? "bg-sky-600 text-white shadow-xs"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <span className="text-[11px] text-slate-500 font-mono">
                  Showing {displayNotices.length} of {content.notices.length} items
                </span>
              </div>

              <div className="space-y-3">
                {displayNotices.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                    No circulars found matching filter criteria. Click "Add New Circular" above to create one.
                  </div>
                ) : (
                  displayNotices.map((notice, index) => {
                    const originalIndex = allNoticesSorted.findIndex((n) => n.id === notice.id);
                    const isFirst = originalIndex === 0;
                    const isLast = originalIndex === allNoticesSorted.length - 1;

                    return (
                      <div
                        key={notice.id}
                        className={`p-4 rounded-2xl border transition-all ${
                          notice.status === "archived"
                            ? "bg-slate-950/40 border-slate-800/60 opacity-60"
                            : notice.status === "draft"
                            ? "bg-slate-950 border-amber-900/60"
                            : "bg-slate-950 border-slate-800 hover:border-sky-500/50"
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="flex flex-col items-center justify-center bg-slate-900 rounded-lg p-1 border border-slate-800 shrink-0 mt-0.5">
                              <button
                                disabled={isFirst}
                                onClick={() => handleMoveNoticePriority(originalIndex, "up")}
                                className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-[10px] font-mono font-bold text-sky-400 my-0.5">
                                #{notice.priority || originalIndex + 1}
                              </span>
                              <button
                                disabled={isLast}
                                onClick={() => handleMoveNoticePriority(originalIndex, "down")}
                                className="p-1 text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2 flex-wrap text-xs">
                                <button
                                  onClick={() => handleToggleNoticeNewBadge(notice)}
                                  className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] uppercase transition-colors cursor-pointer ${
                                    notice.isNew
                                      ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                                  }`}
                                >
                                  {notice.isNew ? "NEW BADGE ON" : "+ ADD NEW"}
                                </button>

                                <span className="bg-sky-950 text-sky-400 text-[10px] font-semibold px-2.5 py-0.5 rounded border border-sky-800/80">
                                  {notice.category}
                                </span>

                                <span
                                  className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded border ${
                                    notice.status === "published" || !notice.status
                                      ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                                      : notice.status === "draft"
                                      ? "bg-amber-950 text-amber-300 border-amber-800"
                                      : "bg-slate-800 text-slate-400 border-slate-700"
                                  }`}
                                >
                                  {notice.status || "published"}
                                </span>

                                <span className="text-slate-400 text-[11px] flex items-center gap-1 font-mono">
                                  <Calendar className="w-3 h-3 text-slate-500" /> {notice.date}
                                </span>
                              </div>

                              <h3 className="font-heading font-extrabold text-sm text-white leading-snug">
                                {notice.title}
                              </h3>

                              {notice.link && (
                                <span className="text-[11px] text-sky-400/90 font-mono truncate max-w-lg block">
                                  Link/PDF: {notice.link}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                            <button
                              onClick={() => setPreviewNotice(notice)}
                              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-sky-400" />
                              <span className="hidden sm:inline">Preview</span>
                            </button>

                            <button
                              onClick={() => handleOpenEditNotice(notice)}
                              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                              <span className="hidden sm:inline">Edit</span>
                            </button>

                            {notice.status === "archived" ? (
                              <button
                                onClick={() => handleToggleNoticeStatus(notice, "published")}
                                className="px-2.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 rounded-xl border border-emerald-800 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                Publish
                              </button>
                            ) : (
                              <button
                                onClick={() => handleToggleNoticeStatus(notice, "archived")}
                                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                              >
                                Archive
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteNotice(notice.id, notice.title)}
                              className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl border border-rose-800/80 text-xs transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB: HOMEPAGE POPUP / ADMISSION BROCHURE MANAGER */}
          {activeTab === "popup" && (
            <div className="space-y-6">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold font-heading text-white">
                      Homepage Popup / Admission Brochure Manager
                    </h2>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded border ${
                        popupForm.status === "published"
                          ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                          : "bg-amber-950 text-amber-400 border-amber-800"
                      }`}
                    >
                      {popupForm.status === "published" ? "Published (Live on Website)" : "Hidden (Disabled)"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Configure the high-converting modern announcement modal, campus imagery, bullet points, CTA button, and bottom stat strip.
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection("popupSettings", popupForm, "Updated Homepage Popup & Admission Brochure Settings")
                  }
                  disabled={saving}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold font-heading text-xs px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-all duration-200 shrink-0 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving Changes..." : "Save Settings"}</span>
                </button>
              </div>

              {/* CARD 1: POPUP STATUS & VISIBILITY */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> 1. Popup Visibility &amp; Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Publication Status *
                    </label>
                    <select
                      value={popupForm.status}
                      onChange={(e) => setPopupForm({ ...popupForm, status: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:border-sky-500 font-mono transition-colors"
                    >
                      <option value="published">Published (Live on Website)</option>
                      <option value="hidden">Hidden (Disabled)</option>
                    </select>
                    <p className="text-[11px] text-slate-400 mt-2">
                      When set to Published, first-time site visitors will see this announcement modal once per session.
                    </p>
                  </div>
                </div>
              </div>

              {/* CARD 2: POPUP CAMPUS IMAGE & CAPTION */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <Camera className="w-4 h-4" /> 2. Popup Campus Photograph &amp; Caption
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left: Image Uploader & Thumbnail */}
                  <div className="md:col-span-6 space-y-4">
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Popup Campus Image URL *
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={popupForm.imageUrl}
                        onChange={(e) => setPopupForm({ ...popupForm, imageUrl: e.target.value })}
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                        placeholder="/images/gallery/campus-overview.jpg"
                      />
                    </div>

                    {/* Preset Image Quick Selector */}
                    <div className="space-y-2">
                      <span className="text-[11px] text-slate-400 font-mono font-semibold block">
                        Quick Select Campus Photo:
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: "Campus Overview", url: "/images/gallery/campus-overview.jpg" },
                          { label: "Campus Building", url: "/images/gallery/campus-building.jpg" },
                          { label: "Campus Entrance", url: "/images/gallery/campus-entrance.jpg" },
                          { label: "Graduation Day", url: "/images/gallery/graduation-group.jpg" },
                          { label: "NVIDIA AI Lab", url: "/images/gallery/lab-cseit.jpg" },
                          { label: "Sports Meet", url: "/images/gallery/sports.jpg" },
                        ].map((opt, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setPopupForm({ ...popupForm, imageUrl: opt.url })}
                            className={`text-[10px] font-mono px-2 py-1.5 rounded-lg border truncate transition-all text-center cursor-pointer ${
                              popupForm.imageUrl === opt.url
                                ? "bg-sky-600 text-white border-sky-400 font-bold"
                                : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                      💡 <strong>Recommended:</strong> High-resolution JPG/PNG, portrait orientation (~480x560px), under 2MB. Avoid text-heavy flyer images — use clean campus photography.
                    </p>
                  </div>

                  {/* Right: Live Image Preview Card */}
                  <div className="md:col-span-6 flex flex-col items-center justify-center bg-slate-950 border border-slate-800 rounded-2xl p-4 relative min-h-[220px]">
                    <span className="text-[10px] uppercase font-mono text-slate-500 mb-2">Live Panel Thumbnail Preview</span>
                    <div className="relative w-44 h-56 rounded-2xl overflow-hidden border border-slate-800 shadow-lg">
                      <img
                        src={popupForm.imageUrl || "/images/gallery/campus-overview.jpg"}
                        alt="Popup Preview"
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-white space-y-1 z-10">
                        <span className="bg-white/95 text-slate-950 text-[9px] font-extrabold uppercase font-mono px-2 py-0.5 rounded-full inline-block">
                          {popupForm.captionBadge || "CAMPUS INFRASTRUCTURE"}
                        </span>
                        <p className="text-[11px] font-bold leading-tight text-white mt-0.5">
                          {popupForm.imageHeadline || "Main Academic & Innovation Campus"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Caption & Image Headline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800/80">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Image Caption Badge (Small Pill)
                    </label>
                    <input
                      type="text"
                      value={popupForm.captionBadge}
                      onChange={(e) => setPopupForm({ ...popupForm, captionBadge: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="CAMPUS INFRASTRUCTURE"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Image Headline (Bottom Text)
                    </label>
                    <input
                      type="text"
                      value={popupForm.imageHeadline}
                      onChange={(e) => setPopupForm({ ...popupForm, imageHeadline: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="Main Academic & Innovation Campus"
                    />
                  </div>
                </div>
              </div>

              {/* CARD 3: POPUP TEXT CONTENT & HIGHLIGHT BULLETS */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> 3. Popup Text Content &amp; Bullet Highlights
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Eyebrow Label (Top Small Title)
                    </label>
                    <input
                      type="text"
                      value={popupForm.eyebrow}
                      onChange={(e) => setPopupForm({ ...popupForm, eyebrow: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="Al-Ameen Engineering College"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Popup Main Headline
                    </label>
                    <input
                      type="text"
                      value={popupForm.headline}
                      onChange={(e) => setPopupForm({ ...popupForm, headline: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="Admissions Open for"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Sub-headline / Highlighted Line
                    </label>
                    <input
                      type="text"
                      value={popupForm.subHeadline}
                      onChange={(e) => setPopupForm({ ...popupForm, subHeadline: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="Academic Year 2026-27"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Popup Description Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={popupForm.description}
                    onChange={(e) => setPopupForm({ ...popupForm, description: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:border-sky-500 font-sans leading-relaxed"
                    placeholder="Empowering the next generation of engineers with industry-aligned autonomous curricula..."
                  />
                </div>

                {/* Repeatable Highlight Bullet Points */}
                <div className="pt-4 border-t border-slate-800/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Highlight Bullet Points (Max 4 Recommended)
                    </label>
                    {popupForm.bulletPoints.length < 4 && (
                      <button
                        type="button"
                        onClick={() =>
                          setPopupForm({ ...popupForm, bulletPoints: [...popupForm.bulletPoints, "New Bullet Feature"] })
                        }
                        className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Bullet Point
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {popupForm.bulletPoints.map((bullet, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <input
                          type="text"
                          value={bullet}
                          onChange={(e) => {
                            const updated = [...popupForm.bulletPoints];
                            updated[idx] = e.target.value;
                            setPopupForm({ ...popupForm, bulletPoints: updated });
                          }}
                          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:border-sky-500"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = popupForm.bulletPoints.filter((_, i) => i !== idx);
                            setPopupForm({ ...popupForm, bulletPoints: updated });
                          }}
                          className="p-2 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                          title="Remove bullet point"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CARD 4: CALL-TO-ACTION BUTTONS */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <Target className="w-4 h-4" /> 4. Popup Call-to-Action Buttons
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Primary Button Text
                    </label>
                    <input
                      type="text"
                      value={popupForm.primaryCtaText}
                      onChange={(e) => setPopupForm({ ...popupForm, primaryCtaText: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="Explore Admissions 2026"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Primary Button Link URL
                    </label>
                    <input
                      type="text"
                      value={popupForm.primaryCtaLink}
                      onChange={(e) => setPopupForm({ ...popupForm, primaryCtaLink: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="/admissions"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Secondary / Dismiss Text
                    </label>
                    <input
                      type="text"
                      value={popupForm.dismissText}
                      onChange={(e) => setPopupForm({ ...popupForm, dismissText: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="Dismiss"
                    />
                  </div>
                </div>
              </div>

              {/* CARD 5: POPUP STATS STRIP (BOTTOM ROW) */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                    <Award className="w-4 h-4" /> 5. Popup Bottom Stat Strip (4 Key Stats)
                  </h3>
                  {popupForm.stats.length < 4 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPopupForm({
                          ...popupForm,
                          stats: [...popupForm.stats, { icon: "award", value: "New Stat", label: "Stat Label" }],
                        })
                      }
                      className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Stat Item
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {popupForm.stats.map((st, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-500">Stat #{idx + 1}</span>
                        {popupForm.stats.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated = popupForm.stats.filter((_, i) => i !== idx);
                              setPopupForm({ ...popupForm, stats: updated });
                            }}
                            className="text-rose-400 hover:text-rose-300 cursor-pointer"
                            title="Remove Stat"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Icon Preset
                        </label>
                        <select
                          value={st.icon}
                          onChange={(e) => {
                            const updated = [...popupForm.stats];
                            updated[idx].icon = e.target.value as any;
                            setPopupForm({ ...popupForm, stats: updated });
                          }}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono"
                        >
                          <option value="award">Award Icon (NAAC / Grade)</option>
                          <option value="trending-up">Trending Up (Placement %)</option>
                          <option value="building">Building (Recruiters)</option>
                          <option value="graduation-cap">Graduation Cap (Counseling Code)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Stat Value
                        </label>
                        <input
                          type="text"
                          value={st.value}
                          onChange={(e) => {
                            const updated = [...popupForm.stats];
                            updated[idx].value = e.target.value;
                            setPopupForm({ ...popupForm, stats: updated });
                          }}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono"
                          placeholder="96%"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          Stat Label
                        </label>
                        <input
                          type="text"
                          value={st.label}
                          onChange={(e) => {
                            const updated = [...popupForm.stats];
                            updated[idx].label = e.target.value;
                            setPopupForm({ ...popupForm, stats: updated });
                          }}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono"
                          placeholder="Placement Record"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: QUICK LINKS BAR MANAGER */}
          {activeTab === "quickLinks" && (
            <div className="space-y-6">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold font-heading text-white">
                      Quick Links Bar Manager (Secondary Navigation)
                    </h2>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded border ${
                        quickLinksForm.status === "published"
                          ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                          : "bg-amber-950 text-amber-400 border-amber-800"
                      }`}
                    >
                      {quickLinksForm.status === "published" ? "Published (Live on Website)" : "Hidden (Disabled)"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage the deep-violet secondary navigation bar (#3B2A6B) sitting flush below the main navbar with NPTEL links, NIRF PDF reports, and International Conference announcements.
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection("quickLinksBar", quickLinksForm, "Updated Quick Links Secondary Bar Settings")
                  }
                  disabled={saving}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold font-heading text-xs px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-all duration-200 shrink-0 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving Changes..." : "Save Settings"}</span>
                </button>
              </div>

              {/* CARD 1: BAR VISIBILITY & STATUS */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <Link2 className="w-4 h-4" /> 1. Quick Links Bar Status &amp; Visibility
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Publication Status *
                    </label>
                    <select
                      value={quickLinksForm.status}
                      onChange={(e) => setQuickLinksForm({ ...quickLinksForm, status: e.target.value as any })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:border-sky-500 font-mono transition-colors"
                    >
                      <option value="published">Published (Live on Website)</option>
                      <option value="hidden">Hidden (Disabled)</option>
                    </select>
                    <p className="text-[11px] text-slate-400 mt-2">
                      Controls whether the secondary deep violet bar (#3B2A6B) is rendered below the main header.
                    </p>
                  </div>
                </div>
              </div>

              {/* CARD 2: NPTEL CERTIFICATION LINKS */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> 2. NPTEL Certification Links
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      NPTEL 25-26 Link URL *
                    </label>
                    <input
                      type="text"
                      value={quickLinksForm.nptel2526Url}
                      onChange={(e) => setQuickLinksForm({ ...quickLinksForm, nptel2526Url: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="/gallery?category=NPTEL"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Target URL for NPTEL 25-26 certification gallery or document.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      NPTEL 24-25 Link URL *
                    </label>
                    <input
                      type="text"
                      value={quickLinksForm.nptel2425Url}
                      onChange={(e) => setQuickLinksForm({ ...quickLinksForm, nptel2425Url: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="https://alameen.ac.in/wp-content/uploads/2026/04/..."
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Target URL for NPTEL 24-25 certification report PDF.
                    </p>
                  </div>
                </div>
              </div>

              {/* CARD 3: NIRF RANKING REPORT PDF LINKS */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <Award className="w-4 h-4" /> 3. NIRF Ranking Report PDF
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    NIRF Report 2025-26 PDF URL *
                  </label>
                  <input
                    type="text"
                    value={quickLinksForm.nirf2526Url}
                    onChange={(e) => setQuickLinksForm({ ...quickLinksForm, nirf2526Url: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                    placeholder="https://alameen.ac.in/wp-content/uploads/2026/04/..."
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    PDF link opening in a new tab when visitors click "NIRF" in the navigation bar.
                  </p>
                </div>
              </div>

              {/* CARD 4: INTERNATIONAL CONFERENCE ANNOUNCEMENT */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> 4. International Conference Announcement
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Conference Link Title *
                    </label>
                    <input
                      type="text"
                      value={quickLinksForm.conferenceTitle}
                      onChange={(e) => setQuickLinksForm({ ...quickLinksForm, conferenceTitle: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="International Conference 2025"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Conference Page / PDF Link URL *
                    </label>
                    <input
                      type="text"
                      value={quickLinksForm.conferenceUrl}
                      onChange={(e) => setQuickLinksForm({ ...quickLinksForm, conferenceUrl: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-sky-500"
                      placeholder="/international-conference-2025/"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: NPTEL CERTIFICATE RECORDS MANAGER */}
          {activeTab === "nptel" && content && (
            <div className="space-y-6">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold font-heading text-white">
                      NPTEL Certificate Records Manager
                    </h2>
                    <span className="bg-purple-950 text-purple-300 border border-purple-800 text-[10px] font-mono px-2.5 py-1 rounded font-bold">
                      {content.nptelCertificates?.length || 0} Verified Records
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage student and faculty NPTEL SWAYAM national certification records displayed on the NPTEL 24-25 and 25-26 gallery pages.
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection("nptelCertificates", content.nptelCertificates, "Saved NPTEL Certificate Records")
                  }
                  disabled={saving}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold font-heading text-xs px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-all duration-200 shrink-0 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving..." : "Save All Records"}</span>
                </button>
              </div>

              {/* NPTEL Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(content.nptelCertificates || []).map((cert, idx) => (
                  <div key={cert.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-sky-400 bg-sky-950 px-2 py-0.5 rounded border border-sky-800">
                        Record #{idx + 1}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                        Score: {cert.score}%
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-sm text-white">{cert.name}</h4>
                      <p className="text-xs text-slate-300 font-medium">{cert.courseTitle}</p>
                      <p className="text-[11px] text-slate-400 font-mono">{cert.institute} • {cert.duration}</p>
                      {cert.rollNo && (
                        <p className="text-[10px] text-purple-300 font-mono truncate">Roll: {cert.rollNo}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: INTERNATIONAL CONFERENCE DETAILS MANAGER */}
          {activeTab === "conference" && content && (
            <div className="space-y-6">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold font-heading text-white">
                      Conference Details Manager
                    </h2>
                    <span className="bg-purple-950 text-purple-300 border border-purple-800 text-[10px] font-mono px-2.5 py-1 rounded font-bold">
                      ICAER 2025 Live
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage title, important submission dates, contact coordinators, registration link, and media partner details for /international-conference-2025.
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection("conferenceDetails", content.conferenceDetails, "Updated International Conference Details")
                  }
                  disabled={saving}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold font-heading text-xs px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 cursor-pointer transition-all duration-200 shrink-0 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Saving..." : "Save Conference Settings"}</span>
                </button>
              </div>

              {/* CARD 1: GENERAL CONFERENCE INFO */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-purple-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> 1. Conference Title &amp; Edition
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Conference Main Title *
                    </label>
                    <input
                      type="text"
                      value={content.conferenceDetails?.title || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          conferenceDetails: { ...content.conferenceDetails, title: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-sans focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Conference Edition Tag / Abbreviation
                    </label>
                    <input
                      type="text"
                      value={content.conferenceDetails?.edition || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          conferenceDetails: { ...content.conferenceDetails, edition: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Subtitle / Organization Disclaimer
                  </label>
                  <textarea
                    rows={2}
                    value={content.conferenceDetails?.subtitle || ""}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        conferenceDetails: { ...content.conferenceDetails, subtitle: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-white font-sans focus:border-purple-500"
                  />
                </div>
              </div>

              {/* CARD 2: CTA LINKS & BROCHURE */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-purple-400 flex items-center gap-2">
                  <Link2 className="w-4 h-4" /> 2. Registration &amp; Brochure Links
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Registration Form URL *
                    </label>
                    <input
                      type="text"
                      value={content.conferenceDetails?.registrationUrl || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          conferenceDetails: { ...content.conferenceDetails, registrationUrl: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Brochure PDF Download URL *
                    </label>
                    <input
                      type="text"
                      value={content.conferenceDetails?.brochurePdfUrl || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          conferenceDetails: { ...content.conferenceDetails, brochurePdfUrl: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-purple-500"
                    />
                  </div>
                </div>
              </div>

              {/* CARD 3: CONFIRMED MEDIA PARTNER */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-purple-400 flex items-center gap-2">
                    <Award className="w-4 h-4" /> 3. Confirmed Media Partner Settings
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-bold">Status:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setContent({
                          ...content,
                          conferenceDetails: {
                            ...content.conferenceDetails,
                            mediaPartner: {
                              ...content.conferenceDetails.mediaPartner!,
                              enabled: !content.conferenceDetails.mediaPartner?.enabled,
                            },
                          },
                        })
                      }
                      className={`px-3 py-1 rounded-full text-xs font-mono font-bold border cursor-pointer transition-colors ${
                        content.conferenceDetails.mediaPartner?.enabled
                          ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                          : "bg-slate-950 text-slate-500 border-slate-800"
                      }`}
                    >
                      {content.conferenceDetails.mediaPartner?.enabled ? "ENABLED (Live)" : "DISABLED"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Media Partner Name *
                    </label>
                    <input
                      type="text"
                      value={content.conferenceDetails?.mediaPartner?.name || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          conferenceDetails: {
                            ...content.conferenceDetails,
                            mediaPartner: {
                              ...content.conferenceDetails.mediaPartner!,
                              name: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-sans focus:border-purple-500"
                      placeholder="All Conference Alert"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Partner Website URL *
                    </label>
                    <input
                      type="text"
                      value={content.conferenceDetails?.mediaPartner?.supportUrl || ""}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          conferenceDetails: {
                            ...content.conferenceDetails,
                            mediaPartner: {
                              ...content.conferenceDetails.mediaPartner!,
                              supportUrl: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-purple-500"
                      placeholder="https://allconferencealert.net/india.php"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Partner Tagline / Description *
                  </label>
                  <input
                    type="text"
                    value={content.conferenceDetails?.mediaPartner?.tagline || ""}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        conferenceDetails: {
                          ...content.conferenceDetails,
                          mediaPartner: {
                            ...content.conferenceDetails.mediaPartner!,
                            tagline: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white font-sans focus:border-purple-500"
                    placeholder="Academic Conference Directory & Media Partner"
                  />
                </div>
              </div>
            </div>
          )}




          {/* TAB: HOMEPAGE HERO & STATS */}
          {activeTab === "homepage" && content && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                    Homepage &amp; Key Statistics
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Last updated:{" "}
                    <span className="font-mono text-sky-400">
                      {new Date(content.homepage.lastUpdated).toLocaleString()}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection(
                      "homepage",
                      content.homepage,
                      "Updated Homepage hero text and statistics"
                    )
                  }
                  disabled={saving}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Homepage Edits
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-2">Hero Main Title</label>
                  <input
                    type="text"
                    value={content.homepage.heroTitle}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homepage: { ...content.homepage, heroTitle: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Hero Subtitle</label>
                  <textarea
                    rows={2}
                    value={content.homepage.heroSubtitle}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homepage: { ...content.homepage, heroSubtitle: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <label className="block text-slate-300 font-bold mb-2">Years Excellence Stat</label>
                    <input
                      type="text"
                      value={content.homepage.statsYears}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          homepage: { ...content.homepage, statsYears: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-2">Sanctioned Seats Stat</label>
                    <input
                      type="text"
                      value={content.homepage.statsIntake}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          homepage: { ...content.homepage, statsIntake: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-2">Placement Rate Stat</label>
                    <input
                      type="text"
                      value={content.homepage.statsPlacementRate}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          homepage: { ...content.homepage, statsPlacementRate: e.target.value },
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ADMISSIONS PORTAL */}
          {activeTab === "admissions" && content && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                    Admissions Portal Settings
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Last updated:{" "}
                    <span className="font-mono text-sky-400">
                      {new Date(content.admissions.lastUpdated).toLocaleString()}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection(
                      "admissions",
                      content.admissions,
                      "Updated Admissions subtext & e-brochure URL"
                    )
                  }
                  disabled={saving}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Admissions Edits
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-2">Admission Norms Subtext</label>
                  <textarea
                    rows={2}
                    value={content.admissions.normsSubtext}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        admissions: { ...content.admissions, normsSubtext: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Scholarships Intro Text</label>
                  <textarea
                    rows={2}
                    value={content.admissions.scholarshipsIntro}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        admissions: { ...content.admissions, scholarshipsIntro: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Official E-Brochure PDF Document Path</label>
                  <input
                    type="text"
                    value={content.admissions.brochurePdfUrl}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        admissions: { ...content.admissions, brochurePdfUrl: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sky-400 font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB: DEPARTMENTS & INTAKE */}
          {activeTab === "departments" && content && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                    Academic Departments &amp; Sanctioned Seat Intake
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Update department titles, codes, and annual seat allocations
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection(
                      "departments",
                      content.departments,
                      "Updated department seat intakes"
                    )
                  }
                  disabled={saving}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Department Edits
                </button>
              </div>

              <div className="space-y-3">
                {content.departments.map((dept, idx) => (
                  <div
                    key={dept.id}
                    className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono bg-sky-950 text-sky-400 font-bold px-2.5 py-1 rounded border border-sky-800">
                        {dept.code}
                      </span>
                      <span className="font-bold text-white text-sm">{dept.name}</span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <label className="text-slate-400 font-medium">Sanctioned Seats:</label>
                      <input
                        type="number"
                        value={dept.intake}
                        onChange={(e) => {
                          const updatedDepts = [...content.departments];
                          updatedDepts[idx].intake = parseInt(e.target.value) || 0;
                          setContent({ ...content, departments: updatedDepts });
                        }}
                        className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-amber-400 font-mono font-bold text-right focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PLACEMENTS & STATS */}
          {activeTab === "placements" && content && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                    Placements &amp; Career Statistics
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Last updated:{" "}
                    <span className="font-mono text-sky-400">
                      {new Date(content.placements.lastUpdated).toLocaleString()}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection(
                      "placements",
                      content.placements,
                      "Updated placement percentages & salary package stats"
                    )
                  }
                  disabled={saving}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Placement Edits
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-2">Overall Placement Rate</label>
                  <input
                    type="text"
                    value={content.placements.placementPercentage}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        placements: { ...content.placements, placementPercentage: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Top Recruiters Count</label>
                  <input
                    type="text"
                    value={content.placements.topRecruitersCount}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        placements: { ...content.placements, topRecruitersCount: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Highest Salary Package</label>
                  <input
                    type="text"
                    value={content.placements.highestPackage}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        placements: { ...content.placements, highestPackage: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-emerald-400 font-mono font-bold text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB: CONTACT INFO */}
          {activeTab === "contact" && content && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                    Institutional Contact &amp; Statutory Info
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Last updated:{" "}
                    <span className="font-mono text-sky-400">
                      {new Date(content.contactInfo.lastUpdated).toLocaleString()}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleSaveSection(
                      "contactInfo",
                      content.contactInfo,
                      "Updated contact details & TNEA counseling code"
                    )
                  }
                  disabled={saving}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" /> Save Contact Edits
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-2">Primary Phone Number</label>
                  <input
                    type="text"
                    value={content.contactInfo.phone}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        contactInfo: { ...content.contactInfo, phone: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Official Email Address</label>
                  <input
                    type="text"
                    value={content.contactInfo.email}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        contactInfo: { ...content.contactInfo, email: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">TNEA Counseling Code</label>
                  <input
                    type="text"
                    value={content.contactInfo.counselingCode}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        contactInfo: { ...content.contactInfo, counselingCode: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sky-400 font-mono font-bold text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-2">Campus Address</label>
                  <input
                    type="text"
                    value={content.contactInfo.address}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        contactInfo: { ...content.contactInfo, address: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB: AUDIT LOG & CHANGE HISTORY */}
          {activeTab === "audit" && content && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-white uppercase">
                    CMS Change History &amp; Audit Trail
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Complete timestamped audit trail recording who changed what and when across all site modules.
                  </p>
                </div>

                <span className="bg-amber-950 text-amber-300 border border-amber-800 text-[10px] font-mono px-3 py-1 rounded-lg font-bold shrink-0">
                  {content.auditLogs.length} Logged Actions
                </span>
              </div>

              {/* Search Bar for Audit Log */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={auditSearchQuery}
                  onChange={(e) => setAuditSearchQuery(e.target.value)}
                  placeholder="Filter activity log by keyword, section, or admin email..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-white text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="space-y-3">
                {filteredAuditLogs.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                    No activity logs match search query.
                  </div>
                ) : (
                  filteredAuditLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-amber-500/40 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono bg-sky-950 text-sky-400 font-bold text-[10px] px-2 py-0.5 rounded border border-sky-800 uppercase">
                            {log.section}
                          </span>
                          <span className="font-bold text-white">{log.details}</span>
                        </div>
                        <p className="text-slate-400 text-[11px]">
                          Modified by: <strong className="text-slate-300 font-mono">{log.author}</strong>
                        </p>
                      </div>

                      <span className="font-mono text-slate-500 text-[11px] shrink-0">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* MODAL: ADD / EDIT COE QUICK PORTAL */}
      <AnimatePresence>
        {isCoePortalModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCoePortalModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-800">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-white uppercase">
                      {editingCoePortal ? "Edit COE Portal Link" : "Add COE Quick Portal Link"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Configure quick link title, target document URL, category, and publication status
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsCoePortalModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCoePortalForm} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Portal / Document Title *</label>
                  <input
                    required
                    type="text"
                    value={coePortalFormData.title}
                    onChange={(e) => setCoePortalFormData({ ...coePortalFormData, title: e.target.value })}
                    placeholder="e.g. Anna University Autonomous Affiliation Order 2025-2026"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Category Tag *</label>
                    <select
                      value={coePortalFormData.category}
                      onChange={(e) => setCoePortalFormData({ ...coePortalFormData, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-emerald-500 focus:outline-none"
                    >
                      <option value="Regulations">Regulations</option>
                      <option value="Orders">Orders</option>
                      <option value="Results">Results</option>
                      <option value="Curriculum">Curriculum</option>
                      <option value="Timetable">Timetable</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Display Priority Order</label>
                    <input
                      type="number"
                      min={1}
                      value={coePortalFormData.priority}
                      onChange={(e) =>
                        setCoePortalFormData({
                          ...coePortalFormData,
                          priority: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-amber-400 font-mono font-bold text-xs focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-slate-300 font-bold">Target URL / PDF File Path *</label>
                    <span className="text-[10px] text-slate-400 font-mono">
                      (Shared Media Library support)
                    </span>
                  </div>
                  <input
                    required
                    type="text"
                    value={coePortalFormData.url}
                    onChange={(e) => setCoePortalFormData({ ...coePortalFormData, url: e.target.value })}
                    placeholder="e.g. /wp-content/uploads/2026/05/AU-Order-2025-2026.pdf"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-emerald-400 font-mono text-xs focus:border-emerald-500 focus:outline-none mb-2"
                  />

                  {/* Pick from existing Disclosures */}
                  {content?.disclosures && content.disclosures.length > 0 && (
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block">
                        Quick Select from Shared Mandatory Disclosures:
                      </span>
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                        {content.disclosures.map((doc) => (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() =>
                              setCoePortalFormData({
                                ...coePortalFormData,
                                url: doc.url,
                                title: coePortalFormData.title || doc.title,
                              })
                            }
                            className="text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-sky-300 px-2 py-1 rounded border border-slate-800 transition-colors cursor-pointer truncate max-w-xs"
                          >
                            + {doc.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Publication Status</label>
                  <select
                    value={coePortalFormData.status}
                    onChange={(e) =>
                      setCoePortalFormData({
                        ...coePortalFormData,
                        status: e.target.value as any,
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="published">Published (Live on Website)</option>
                    <option value="draft">Draft (Private Admin Only)</option>
                    <option value="archived">Archived (Unpublished)</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsCoePortalModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-shimmer px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingCoePortal ? "Update Portal Link" : "Publish Portal Link"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD / EDIT GALLERY ALBUM */}
      <AnimatePresence>
        {isGalleryModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsGalleryModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 relative max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-purple-950 text-purple-300 rounded-xl border border-purple-800">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-white uppercase">
                      {editingAlbum ? "Edit Photo Album" : "Create New Photo Album"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Configure album title, category, cover image, and bulk upload photos
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsGalleryModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveAlbumForm} className="space-y-5 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Album Title *</label>
                  <input
                    required
                    type="text"
                    value={albumFormData.title}
                    onChange={(e) => setAlbumFormData({ ...albumFormData, title: e.target.value })}
                    placeholder="e.g. 13th Graduation Day Ceremony 2026"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Category Tag *</label>
                    <select
                      value={albumFormData.category}
                      onChange={(e) =>
                        setAlbumFormData({
                          ...albumFormData,
                          category: e.target.value,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-purple-500 focus:outline-none"
                    >
                      <option value="Graduation">Graduation</option>
                      <option value="Academics">Academics</option>
                      <option value="Sports">Sports</option>
                      <option value="Cultural">Cultural</option>
                      <option value="NSS">NSS</option>
                      <option value="Campus Infrastructure">Campus Infrastructure</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Cover Image Path / URL *</label>
                    <input
                      required
                      type="text"
                      value={albumFormData.coverImage}
                      onChange={(e) => setAlbumFormData({ ...albumFormData, coverImage: e.target.value })}
                      placeholder="e.g. /images/gallery/graduation-group.jpg"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-purple-300 font-mono text-xs focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Album Description</label>
                  <textarea
                    rows={2}
                    value={albumFormData.description}
                    onChange={(e) => setAlbumFormData({ ...albumFormData, description: e.target.value })}
                    placeholder="Short summary of events, awards, or lab facilities showcased in this album..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-slate-300 font-bold">
                      Bulk Image Upload &amp; Optimization
                    </label>
                    <span className="text-[11px] text-purple-400 font-mono font-bold">
                      {albumFormData.photos.length} Photos Attached
                    </span>
                  </div>

                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleBulkFileUpload(e.dataTransfer.files);
                    }}
                    className="p-6 rounded-2xl bg-slate-950 border-2 border-dashed border-purple-800/80 hover:border-purple-500 flex flex-col items-center justify-center text-center transition-all cursor-pointer group"
                  >
                    <UploadCloud className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform mb-2" />
                    <p className="text-xs font-bold text-white">
                      Drag &amp; drop multiple image files here to bulk upload
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Automatic thumbnail generation and canvas JPEG compression on upload
                    </p>
                    <label className="mt-3 bg-purple-950 hover:bg-purple-900 text-purple-300 border border-purple-800 text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer">
                      <span>Select Files from Computer</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleBulkFileUpload(e.target.files)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={customPhotoInput}
                      onChange={(e) => setCustomPhotoInput(e.target.value)}
                      placeholder="Or paste an image URL to add to album..."
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-white text-xs focus:border-purple-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddSinglePhotoUrl}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-xl border border-slate-700 transition-colors cursor-pointer"
                    >
                      + Add URL
                    </button>
                  </div>

                  {albumFormData.photos.length > 0 && (
                    <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">
                        Uploaded Photos ({albumFormData.photos.length}) — Click thumbnail to set as album Cover Photo:
                      </span>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-44 overflow-y-auto p-1">
                        {albumFormData.photos.map((photoUrl, idx) => (
                          <div
                            key={idx}
                            className={`relative h-16 rounded-xl overflow-hidden border transition-all cursor-pointer group ${
                              albumFormData.coverImage === photoUrl
                                ? "border-amber-400 ring-2 ring-amber-400/50"
                                : "border-slate-800 hover:border-purple-400"
                            }`}
                            onClick={() => setAlbumFormData({ ...albumFormData, coverImage: photoUrl })}
                            title="Click to set as Cover Photo"
                          >
                            <Image
                              src={photoUrl}
                              alt={`Thumbnail ${idx + 1}`}
                              fill
                              sizes="60px"
                              className="object-cover"
                            />
                            {albumFormData.coverImage === photoUrl && (
                              <span className="absolute bottom-0 inset-x-0 bg-amber-500 text-slate-950 font-bold text-[8px] text-center uppercase font-mono py-0.5">
                                COVER
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemovePhotoFromAlbum(idx);
                              }}
                              className="absolute top-1 right-1 p-0.5 bg-rose-950/90 text-rose-300 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Delete Photo"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Display Priority Order</label>
                    <input
                      type="number"
                      min={1}
                      value={albumFormData.priority}
                      onChange={(e) =>
                        setAlbumFormData({
                          ...albumFormData,
                          priority: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-purple-400 font-mono font-bold text-xs focus:border-purple-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Publication Status</label>
                    <select
                      value={albumFormData.status}
                      onChange={(e) =>
                        setAlbumFormData({
                          ...albumFormData,
                          status: e.target.value as any,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-purple-500 focus:outline-none"
                    >
                      <option value="published">Published (Live on Website)</option>
                      <option value="draft">Draft (Private Admin Only)</option>
                      <option value="archived">Archived (Unpublished)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={albumFormData.showOnHomepage}
                      onChange={(e) =>
                        setAlbumFormData({ ...albumFormData, showOnHomepage: e.target.checked })
                      }
                      className="w-4 h-4 text-purple-500 rounded focus:ring-purple-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-white block">★ Show on Homepage "Campus Moments"</span>
                      <span className="text-[11px] text-slate-400 font-light">
                        Includes album cover &amp; details in the homepage photo carousel section
                      </span>
                    </div>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsGalleryModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-shimmer px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingAlbum ? "Update Album" : "Publish Album"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: PREVIEW GALLERY ALBUM */}
      <AnimatePresence>
        {previewAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewAlbum(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 border border-slate-800 relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase font-mono">
                  <Eye className="w-4 h-4 text-purple-400" /> Super Admin Album Preview
                </div>
                <button
                  onClick={() => setPreviewAlbum(null)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-purple-950 text-purple-300 text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border border-purple-800">
                    {previewAlbum.category}
                  </span>
                  {previewAlbum.showOnHomepage && (
                    <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-amber-500/30">
                      ★ Homepage Active
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold font-heading text-white">{previewAlbum.title}</h3>
                <p className="text-xs text-slate-300">{previewAlbum.description}</p>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {(previewAlbum.photos || [previewAlbum.coverImage]).map((photo, i) => (
                    <div key={i} className="relative h-28 rounded-xl overflow-hidden border border-slate-800">
                      <Image src={photo} alt={`Photo ${i + 1}`} fill sizes="150px" className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl text-xs text-slate-400 flex items-center justify-between border border-slate-800">
                <span>Status: <strong className="uppercase font-mono text-purple-400">{previewAlbum.status}</strong></span>
                <button
                  onClick={() => setPreviewAlbum(null)}
                  className="px-4 py-2 bg-slate-800 text-white font-bold rounded-xl"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD / EDIT DISCLOSURE DOCUMENT */}
      <AnimatePresence>
        {isDisclosureModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDisclosureModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-800">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-white uppercase">
                      {editingDisclosure ? "Edit Disclosure Document" : "Add Mandatory Disclosure Document"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Syncs automatically to Homepage, About Us grid, and Footer
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsDisclosureModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveDisclosureForm} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Document Title *</label>
                  <input
                    required
                    type="text"
                    value={disclosureFormData.title}
                    onChange={(e) => setDisclosureFormData({ ...disclosureFormData, title: e.target.value })}
                    placeholder="e.g. NAAC Self Study Report (SSR)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Category *</label>
                    <select
                      value={disclosureFormData.category}
                      onChange={(e) =>
                        setDisclosureFormData({
                          ...disclosureFormData,
                          category: e.target.value,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-emerald-500 focus:outline-none"
                    >
                      {(content?.disclosureCategories || ["Accreditation", "Statutory", "HR & Policies", "Quality Assurance", "Governance"]).map(
                        (cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">File Size (e.g. 4.2 MB)</label>
                    <input
                      type="text"
                      value={disclosureFormData.fileSize}
                      onChange={(e) => setDisclosureFormData({ ...disclosureFormData, fileSize: e.target.value })}
                      placeholder="e.g. 3.5 MB"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-mono text-xs focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">PDF File Path / Download URL *</label>
                  <input
                    required
                    type="text"
                    value={disclosureFormData.url}
                    onChange={(e) => setDisclosureFormData({ ...disclosureFormData, url: e.target.value })}
                    placeholder="e.g. /wp-content/uploads/2024/04/AICTE_Mandatory-Disclosure.pdf"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-emerald-400 font-mono text-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Display Priority Order</label>
                    <input
                      type="number"
                      min={1}
                      value={disclosureFormData.priority}
                      onChange={(e) =>
                        setDisclosureFormData({
                          ...disclosureFormData,
                          priority: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-amber-400 font-mono font-bold text-xs focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Publication Status</label>
                    <select
                      value={disclosureFormData.status}
                      onChange={(e) =>
                        setDisclosureFormData({
                          ...disclosureFormData,
                          status: e.target.value as any,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-emerald-500 focus:outline-none"
                    >
                      <option value="published">Published (Live Everywhere)</option>
                      <option value="draft">Draft (Private Admin Only)</option>
                      <option value="archived">Archived (Unpublished)</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsDisclosureModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-shimmer px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingDisclosure ? "Update Document" : "Publish Document"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD / EDIT NOTICE FORM */}
      <AnimatePresence>
        {isNoticeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsNoticeModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-sky-950 text-sky-400 rounded-xl border border-sky-800">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-white uppercase">
                      {editingNotice ? "Edit Circular Notice" : "Add New Circular Notice"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Configure circular details, priority, and publication status
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsNoticeModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveNoticeForm} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Notice Title *</label>
                  <input
                    required
                    type="text"
                    value={noticeFormData.title}
                    onChange={(e) => setNoticeFormData({ ...noticeFormData, title: e.target.value })}
                    placeholder="e.g. 13th Graduation Day Guidelines for Degree Recipients"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-xs focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Category Tag *</label>
                    <select
                      value={noticeFormData.category}
                      onChange={(e) =>
                        setNoticeFormData({
                          ...noticeFormData,
                          category: e.target.value as any,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-sky-500 focus:outline-none"
                    >
                      <option value="Exam">Exam</option>
                      <option value="Academic">Academic</option>
                      <option value="Graduation">Graduation</option>
                      <option value="General">General</option>
                      <option value="Placement">Placement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Circular Date *</label>
                    <input
                      required
                      type="text"
                      value={noticeFormData.date}
                      onChange={(e) => setNoticeFormData({ ...noticeFormData, date: e.target.value })}
                      placeholder="e.g. 2026-07-26 or July 26, 2026"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-mono text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-slate-300 font-bold">Attached PDF / External Link (Optional)</label>
                    <span className="text-[10px] text-slate-400 font-mono">(Shared Media Library)</span>
                  </div>
                  <input
                    type="text"
                    value={noticeFormData.link}
                    onChange={(e) => setNoticeFormData({ ...noticeFormData, link: e.target.value })}
                    placeholder="e.g. /wp-content/uploads/2026/07/Graduation-Invitation.pdf"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sky-400 font-mono text-xs focus:border-sky-500 focus:outline-none mb-2"
                  />

                  {/* Pick from existing Disclosures / Media documents */}
                  {content?.disclosures && content.disclosures.length > 0 && (
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase block">
                        Quick Select from Shared Documents Library:
                      </span>
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                        {content.disclosures.map((doc) => (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() =>
                              setNoticeFormData({
                                ...noticeFormData,
                                link: doc.url,
                              })
                            }
                            className="text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-sky-300 px-2 py-1 rounded border border-slate-800 transition-colors cursor-pointer truncate max-w-xs"
                          >
                            + {doc.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Display Priority Order</label>
                    <input
                      type="number"
                      min={1}
                      value={noticeFormData.priority}
                      onChange={(e) =>
                        setNoticeFormData({
                          ...noticeFormData,
                          priority: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-amber-400 font-mono font-bold text-xs focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Publication Status</label>
                    <select
                      value={noticeFormData.status}
                      onChange={(e) =>
                        setNoticeFormData({
                          ...noticeFormData,
                          status: e.target.value as any,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:border-sky-500 focus:outline-none"
                    >
                      <option value="published">Published (Live on Website)</option>
                      <option value="draft">Draft (Private Admin Only)</option>
                      <option value="archived">Archived (Unpublished)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={noticeFormData.isNew}
                      onChange={(e) => setNoticeFormData({ ...noticeFormData, isNew: e.target.checked })}
                      className="w-4 h-4 text-amber-500 rounded focus:ring-sky-500"
                    />
                    <div>
                      <span className="text-xs font-bold text-white block">Highlight with "NEW" Badge</span>
                      <span className="text-[11px] text-slate-400 font-light">
                        Displays glowing amber NEW badge next to notice on live homepage &amp; COE page
                      </span>
                    </div>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsNoticeModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-shimmer px-5 py-2.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingNotice ? "Update Circular" : "Publish Circular"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: PREVIEW NOTICE AS VISITOR */}
      <AnimatePresence>
        {previewNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewNotice(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl space-y-6 border border-slate-200 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-600 uppercase font-mono">
                  <Eye className="w-4 h-4 text-sky-600" /> Visitor Circular Live Preview
                </div>
                <button
                  onClick={() => setPreviewNotice(null)}
                  className="p-1 text-slate-400 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  {previewNotice.isNew && (
                    <span className="bg-amber-500 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full font-mono shadow-2xs">
                      NEW
                    </span>
                  )}
                  <span className="bg-sky-100 text-sky-800 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-sky-200">
                    {previewNotice.category}
                  </span>
                  <span className="text-slate-500 text-xs flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {previewNotice.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-heading text-slate-900 leading-snug">
                  {previewNotice.title}
                </h3>

                {previewNotice.link && (
                  <div className="pt-2 flex items-center justify-between border-t border-slate-200/80">
                    <span className="text-xs text-slate-500 font-mono truncate max-w-xs">
                      Target: {previewNotice.link}
                    </span>
                    <a
                      href={previewNotice.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-sky-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow"
                    >
                      <Download className="w-4 h-4" /> Download Attachment
                    </a>
                  </div>
                )}
              </div>

              <div className="bg-slate-100 p-4 rounded-xl text-xs text-slate-600 flex items-center justify-between">
                <span>Status: <strong className="uppercase font-mono font-bold text-slate-900">{previewNotice.status}</strong></span>
                <button
                  onClick={() => setPreviewNotice(null)}
                  className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Status Footer */}
      <footer className="py-4 px-6 border-t border-slate-800 text-center text-xs text-slate-500">
        Super Admin CMS Engine • Developed by <strong className="text-slate-400">Geetorus Technologies</strong>
      </footer>
    </div>
  );
}
