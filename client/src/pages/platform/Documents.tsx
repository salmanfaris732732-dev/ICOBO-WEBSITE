import { useState, useRef } from "react";
import { trpc } from "@/lib/trpc";
import {
  FileText, Upload, Loader2, Zap, Eye, Download,
  File, Image, FileCheck, AlertCircle, Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Streamdown } from "streamdown";

const TYPE_ICONS: Record<string, any> = {
  invoice: FileText,
  bill_of_lading: File,
  certificate: FileCheck,
  packing_list: File,
  inspection_report: Eye,
  lc_document: FileText,
  contract: FileText,
  other: File,
};

const TYPE_COLORS: Record<string, string> = {
  invoice: "text-blue-400 bg-blue-500/10",
  bill_of_lading: "text-purple-400 bg-purple-500/10",
  certificate: "text-[#00e676] bg-[#00e676]/10",
  packing_list: "text-orange-400 bg-orange-500/10",
  inspection_report: "text-cyan-400 bg-cyan-500/10",
  lc_document: "text-yellow-400 bg-yellow-500/10",
  contract: "text-pink-400 bg-pink-500/10",
  other: "text-gray-400 bg-gray-500/10",
};

export default function Documents() {
  const [filterType, setFilterType] = useState<string | undefined>();
  const [selectedDoc, setSelectedDoc] = useState<number | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadType, setUploadType] = useState("invoice");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const { data: docs, isLoading, refetch } = trpc.platform.documents.list.useQuery(
    filterType ? { orderId: undefined } : {}
  );

  const uploadMutation = trpc.platform.documents.upload.useMutation({
    onSuccess: () => {
      setUploadFile(null);
      refetch();
    },
  });

  const aiExtractMutation = trpc.platform.documents.aiExtract.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const handleUpload = async () => {
    if (!uploadFile) return;
    setUploading(true);

    try {
      // Read file as base64
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(",")[1];
        uploadMutation.mutate({
          name: uploadFile.name,
          type: uploadType as any,
          fileData: base64,
          mimeType: uploadFile.type,
        });
        setUploading(false);
      };
      reader.readAsDataURL(uploadFile);
    } catch {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <FileText size={24} className="text-orange-400" />
          AI Document Processing
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Upload trade documents — AI automatically extracts key data
        </p>
      </div>

      {/* Upload Area */}
      <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-1">
            <label className="text-sm text-gray-400 mb-2 block">Document Type</label>
            <select
              value={uploadType}
              onChange={(e) => setUploadType(e.target.value)}
              className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
            >
              <option value="invoice">Invoice</option>
              <option value="bill_of_lading">Bill of Lading</option>
              <option value="certificate">Certificate</option>
              <option value="packing_list">Packing List</option>
              <option value="inspection_report">Inspection Report</option>
              <option value="lc_document">LC Document</option>
              <option value="contract">Contract</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="md:col-span-1">
            <label className="text-sm text-gray-400 mb-2 block">Select File</label>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
              className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2 text-sm file:mr-4 file:py-1 file:px-3 file:border-0 file:text-sm file:bg-[#00e676]/10 file:text-[#00e676] file:cursor-pointer"
            />
          </div>
          <div>
            <Button
              onClick={handleUpload}
              disabled={!uploadFile || uploading || uploadMutation.isPending}
              className="w-full bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90 py-2.5"
            >
              {uploading || uploadMutation.isPending ? (
                <><Loader2 size={16} className="mr-2 animate-spin" /> Uploading...</>
              ) : (
                <><Upload size={16} className="mr-2" /> Upload & Process</>
              )}
            </Button>
          </div>
        </div>
        {uploadFile && (
          <div className="mt-3 flex items-center gap-2 text-sm text-gray-400">
            <File size={14} />
            <span>{uploadFile.name}</span>
            <span className="text-gray-600">({(uploadFile.size / 1024).toFixed(1)} KB)</span>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {["all", "invoice", "bill_of_lading", "certificate", "packing_list", "inspection_report", "lc_document", "contract"].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type === "all" ? undefined : type)}
            className={`px-3 py-1.5 text-xs font-medium border transition-all ${
              (type === "all" && !filterType) || filterType === type
                ? "bg-[#00e676]/10 text-[#00e676] border-[#00e676]/30"
                : "bg-[#0d1117] text-gray-400 border-[#1e2a3a] hover:border-[#1e2a3a]/80"
            }`}
          >
            {type.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {/* Documents List */}
      <div className="bg-[#0d1117] border border-[#1e2a3a]">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-[#00e676] animate-spin" />
          </div>
        ) : docs && docs.length > 0 ? (
          <div className="divide-y divide-[#1e2a3a]">
            {docs.map((doc) => {
              const Icon = TYPE_ICONS[doc.type] || File;
              const color = TYPE_COLORS[doc.type] || TYPE_COLORS.other;
              return (
                <div
                  key={doc.id}
                  className="p-5 hover:bg-[#1e2a3a]/20 transition-all cursor-pointer"
                  onClick={() => setSelectedDoc(selectedDoc === doc.id ? null : doc.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 flex items-center justify-center ${color}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{doc.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {doc.type.replace(/_/g, " ")} · Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {doc.status === 'processed' ? (
                        <span className="px-2 py-0.5 text-xs font-medium bg-[#00e676]/10 text-[#00e676] border border-[#00e676]/30">
                          AI Processed
                        </span>
                      ) : (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            aiExtractMutation.mutate({ documentId: doc.id, fileUrl: doc.fileUrl });
                          }}
                          disabled={aiExtractMutation.isPending}
                          className="bg-[#00e676] text-[#0a0e14] text-xs font-semibold hover:bg-[#00e676]/90"
                        >
                          <Zap size={12} className="mr-1" /> Extract Data
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Expanded - AI Extracted Data */}
                  {selectedDoc === doc.id && doc.aiExtractedData != null && (
                    <div className="mt-4 pt-4 border-t border-[#1e2a3a]">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap size={14} className="text-[#00e676]" />
                        <span className="text-sm font-medium text-[#00e676]">AI Extracted Data</span>
                      </div>
                      <div className="prose prose-invert prose-sm max-w-none prose-p:text-gray-300">
                        <Streamdown>
                          {typeof doc.aiExtractedData === 'string'
                            ? (doc.aiExtractedData as string)
                            : JSON.stringify(doc.aiExtractedData, null, 2)}
                        </Streamdown>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Upload size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No documents uploaded</p>
            <p className="text-gray-500 text-sm mt-1">Upload your first trade document for AI processing</p>
          </div>
        )}
      </div>
    </div>
  );
}
