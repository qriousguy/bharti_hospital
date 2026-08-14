"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Code,
  Eye,
  Edit3,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const [activeTab, setActiveTab] = useState<"edit" | "preview" | "code">("edit");
  const editorRef = useRef<HTMLDivElement>(null);

  // Sync internal content editable container when tab switches to edit
  useEffect(() => {
    if (activeTab === "edit" && editorRef.current) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || "";
      }
    }
  }, [activeTab]);

  const execCommand = (command: string, value: string | null = null) => {
    document.execCommand(command, false, value ?? undefined);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const insertLink = () => {
    const url = prompt("Enter URL:", "https://");
    if (url) {
      execCommand("createLink", url);
    }
  };

  return (
    <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950 flex flex-col">
      {/* Editor Header Bar & Tabs */}
      <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        {/* Formatting Toolbar */}
        {activeTab === "edit" && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => execCommand("bold")}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Bold (Ctrl+B)"
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => execCommand("italic")}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Italic (Ctrl+I)"
            >
              <Italic className="w-3.5 h-3.5" />
            </button>

            <span className="w-px h-4 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={() => execCommand("formatBlock", "<h2>")}
              className="px-2 py-1 text-[11px] font-bold text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Heading 2"
            >
              H2
            </button>
            <button
              type="button"
              onClick={() => execCommand("formatBlock", "<h3>")}
              className="px-2 py-1 text-[11px] font-bold text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Heading 3"
            >
              H3
            </button>
            <button
              type="button"
              onClick={() => execCommand("formatBlock", "<p>")}
              className="px-2 py-1 text-[11px] text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Paragraph"
            >
              P
            </button>

            <span className="w-px h-4 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={() => execCommand("insertUnorderedList")}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Bullet List"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => execCommand("insertOrderedList")}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Numbered List"
            >
              <ListOrdered className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => execCommand("formatBlock", "<blockquote>")}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Quote"
            >
              <Quote className="w-3.5 h-3.5" />
            </button>

            <span className="w-px h-4 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={insertLink}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors"
              title="Insert Link"
            >
              <LinkIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* View Mode Tabs */}
        <div className="flex items-center gap-1 ml-auto">
          <button
            type="button"
            onClick={() => setActiveTab("edit")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
              activeTab === "edit"
                ? "bg-bharti-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Edit3 className="w-3 h-3" />
            <span>Visual Editor</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("code")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
              activeTab === "code"
                ? "bg-bharti-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Code className="w-3 h-3" />
            <span>HTML Source</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
              activeTab === "preview"
                ? "bg-bharti-600 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="p-3 min-h-[220px] max-h-[400px] overflow-y-auto">
        {activeTab === "edit" && (
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            onBlur={handleInput}
            className="outline-none text-xs text-slate-100 min-h-[200px] prose prose-invert max-w-none focus:ring-0 leading-relaxed font-sans"
          />
        )}

        {activeTab === "code" && (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={10}
            className="w-full h-full bg-slate-950 text-cyan-300 font-mono text-[11px] outline-none border-none p-0 resize-none"
            placeholder="<p>Write raw HTML here...</p>"
          />
        )}

        {activeTab === "preview" && (
          <div
            className="prose prose-invert max-w-none text-xs text-slate-200 space-y-2 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: value || "<p class='text-slate-500 italic'>No content to preview.</p>" }}
          />
        )}
      </div>
    </div>
  );
}
