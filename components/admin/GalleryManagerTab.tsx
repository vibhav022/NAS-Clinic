"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  ImagePlus,
  Pencil,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import {
  ApiError,
  deleteAdminGalleryItem,
  reorderAdminGallery,
  updateAdminGalleryItem,
  uploadAdminGalleryImage,
  type GalleryItemRecord,
} from "@/services";

interface GalleryManagerTabProps {
  items: GalleryItemRecord[];
  onRefresh: () => Promise<void>;
  onUnauthorized: () => void;
}

export function GalleryManagerTab({
  items,
  onRefresh,
  onUnauthorized,
}: GalleryManagerTabProps) {
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [label, setLabel] = useState("Sanctuary");
  const [isPublished, setIsPublished] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAltText, setEditAltText] = useState("");
  const [editLabel, setEditLabel] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function handleError(err: unknown, fallback: string) {
    if (err instanceof ApiError && err.status === 401) {
      onUnauthorized();
      return;
    }
    setError(err instanceof ApiError ? err.message : fallback);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(selected ? URL.createObjectURL(selected) : null);
  }

  async function handleUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (!file) {
      setError("Please select a JPEG, PNG, or WebP image to upload.");
      return;
    }
    if (!title.trim() || !altText.trim()) {
      setError("Please enter both a title and alt text for the image.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title.trim());
    formData.append("altText", altText.trim());
    formData.append("label", label.trim() || "Clinic");
    formData.append("isPublished", String(isPublished));

    setIsUploading(true);
    try {
      await uploadAdminGalleryImage(formData);
      setTitle("");
      setAltText("");
      setLabel("Sanctuary");
      setIsPublished(true);
      setFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setNotice("Gallery image uploaded and saved.");
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to upload gallery image.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleTogglePublish(item: GalleryItemRecord) {
    setError(null);
    setNotice(null);
    setBusyId(item._id);
    try {
      await updateAdminGalleryItem(item._id, {
        isPublished: !item.isPublished,
      });
      await onRefresh();
    } catch (err) {
      handleError(err, "Could not update visibility.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setError(null);
    const reordered = [...items];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);
    setBusyId(moved._id);
    try {
      await reorderAdminGallery(reordered.map((g) => g._id));
      await onRefresh();
    } catch (err) {
      handleError(err, "Could not reorder gallery items.");
    } finally {
      setBusyId(null);
    }
  }

  function startEdit(item: GalleryItemRecord) {
    setEditingId(item._id);
    setEditTitle(item.title);
    setEditAltText(item.altText);
    setEditLabel(item.label);
  }

  async function handleSaveEdit(id: string) {
    setError(null);
    setNotice(null);
    if (!editTitle.trim() || !editAltText.trim()) {
      setError("Title and alt text cannot be empty.");
      return;
    }
    setBusyId(id);
    try {
      await updateAdminGalleryItem(id, {
        title: editTitle.trim(),
        altText: editAltText.trim(),
        label: editLabel.trim() || "Clinic",
      });
      setEditingId(null);
      setNotice("Gallery details updated.");
      await onRefresh();
    } catch (err) {
      handleError(err, "Could not save changes.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleReplaceFile(id: string, e: ChangeEvent<HTMLInputElement>) {
    const nextFile = e.target.files?.[0];
    if (!nextFile) return;
    setError(null);
    setNotice(null);
    setBusyId(id);
    try {
      const formData = new FormData();
      formData.append("file", nextFile);
      await updateAdminGalleryItem(id, formData);
      setNotice("Gallery image replaced.");
      await onRefresh();
    } catch (err) {
      handleError(err, "Could not replace image.");
    } finally {
      setBusyId(null);
      e.target.value = "";
    }
  }

  async function handleDelete(item: GalleryItemRecord) {
    setError(null);
    setNotice(null);
    setBusyId(item._id);
    try {
      await deleteAdminGalleryItem(item._id);
      setNotice(`Removed "${item.title}".`);
      await onRefresh();
    } catch (err) {
      handleError(err, "Could not delete gallery item.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      {/* Upload Form */}
      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="mb-4 flex items-center gap-2.5">
          <ImagePlus className="h-5 w-5 text-[var(--color-teal)]" />
          <h2 className="font-[family-name:var(--font-playfair)] text-[22px] font-normal text-[var(--color-navy)]">
            Add Clinic Gallery Photo
          </h2>
        </div>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-900"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-900"
          >
            {notice}
          </p>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gallery-title"
                  className="mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-navy)]"
                >
                  Photo Title *
                </label>
                <input
                  id="gallery-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Serene Clinic Reception"
                  className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)]"
                />
              </div>

              <div>
                <label
                  htmlFor="gallery-label"
                  className="mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-navy)]"
                >
                  Category Label
                </label>
                <input
                  id="gallery-label"
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g. Arrival, Consultation, Therapy"
                  className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="gallery-alt"
                className="mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-navy)]"
              >
                Alt Text (for accessibility &amp; SEO) *
              </label>
              <input
                id="gallery-alt"
                type="text"
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="Describe what is shown in the photograph"
                className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-3.5 py-2.5 text-[14px] text-[var(--color-navy)] outline-none focus:border-[var(--color-teal)]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[var(--color-navy)]">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-teal)]"
                />
                Publish immediately on website
              </label>

              <PrimaryButton
                type="submit"
                size="md"
                disabled={isUploading}
                leftIcon={<Upload className="h-4 w-4" />}
              >
                {isUploading ? "Uploading..." : "Upload Photo"}
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-4">
            <label
              htmlFor="gallery-file"
              className="flex h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] p-4 text-center transition-colors hover:border-[var(--color-teal)]"
            >
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt="Selected preview"
                  className="h-full w-full rounded-lg object-cover"
                />
              ) : (
                <>
                  <Upload className="mb-2 h-6 w-6 text-[var(--color-teal)]" />
                  <span className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
                    Choose JPEG, PNG, or WebP
                  </span>
                  <span className="mt-1 text-[11px] text-[var(--color-muted)]">
                    Max 5 MB
                  </span>
                </>
              )}
              <input
                id="gallery-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </form>

      {/* Existing Gallery Items */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-[family-name:var(--font-playfair)] text-[20px] text-[var(--color-navy)]">
            Managed Gallery ({items.length})
          </h3>
          <p className="text-[12px] text-[var(--color-muted)]">
            Published photos appear on /gallery immediately.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-10 text-center text-[14px] text-[var(--color-muted)]">
            No gallery photos uploaded yet. Upload your first clinic photograph above.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item, idx) => (
              <div
                key={item._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-white shadow-sm sm:flex-row"
              >
                <div className="relative h-44 w-full shrink-0 bg-[var(--color-surface-container)] sm:h-auto sm:w-44">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.altText}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      item.isPublished
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-700 text-white"
                    }`}
                  >
                    {item.isPublished ? "Published" : "Hidden"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  {editingId === item._id ? (
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Title"
                        className="w-full rounded-lg border border-[var(--color-border-hairline)] px-2.5 py-1.5 text-[13px]"
                      />
                      <input
                        type="text"
                        value={editLabel}
                        onChange={(e) => setEditLabel(e.target.value)}
                        placeholder="Category label"
                        className="w-full rounded-lg border border-[var(--color-border-hairline)] px-2.5 py-1.5 text-[12px]"
                      />
                      <input
                        type="text"
                        value={editAltText}
                        onChange={(e) => setEditAltText(e.target.value)}
                        placeholder="Alt text"
                        className="w-full rounded-lg border border-[var(--color-border-hairline)] px-2.5 py-1.5 text-[12px]"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busyId === item._id}
                          onClick={() => handleSaveEdit(item._id)}
                          className="rounded-lg bg-[var(--color-teal)] px-3 py-1.5 text-[12px] font-semibold text-white"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-[var(--color-border-hairline)] px-3 py-1.5 text-[12px] font-semibold text-[var(--color-muted)]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-teal-dark)]">
                        {item.label} &middot; #{idx + 1}
                      </span>
                      <h4 className="font-[family-name:var(--font-playfair)] text-[17px] font-medium text-[var(--color-navy)]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[12px] text-[var(--color-muted)]">
                        {item.altText}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--color-border-hairline)] pt-3">
                    <SecondaryButton
                      type="button"
                      size="md"
                      disabled={idx === 0 || busyId === item._id}
                      onClick={() => handleMove(idx, -1)}
                      aria-label="Move up"
                      className="px-2.5 py-1.5 text-[12px]"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </SecondaryButton>
                    <SecondaryButton
                      type="button"
                      size="md"
                      disabled={idx === items.length - 1 || busyId === item._id}
                      onClick={() => handleMove(idx, 1)}
                      aria-label="Move down"
                      className="px-2.5 py-1.5 text-[12px]"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </SecondaryButton>
                    <SecondaryButton
                      type="button"
                      size="md"
                      disabled={busyId === item._id}
                      onClick={() => handleTogglePublish(item)}
                      className="px-2.5 py-1.5 text-[12px]"
                    >
                      {item.isPublished ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Publish</span>
                        </>
                      )}
                    </SecondaryButton>
                    <SecondaryButton
                      type="button"
                      size="md"
                      onClick={() => startEdit(item)}
                      className="px-2.5 py-1.5 text-[12px]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </SecondaryButton>
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--color-navy)]/20 bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[var(--color-navy)] hover:bg-[var(--color-surface-low)]">
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Replace</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handleReplaceFile(item._id, e)}
                        className="sr-only"
                      />
                    </label>
                    <button
                      type="button"
                      disabled={busyId === item._id}
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1.5 text-[12px] font-semibold text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
