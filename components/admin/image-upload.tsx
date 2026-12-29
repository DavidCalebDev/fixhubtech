"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing";

export function ImageUpload({ defaultValue }: { defaultValue?: string }) {
    const [imageUrl, setImageUrl] = useState<string>(defaultValue || "");
    const [, setIsUploading] = useState(false);

    return (
        <div className="space-y-4">
            {imageUrl ? (
                <div className="relative border border-[#e8e2dc] rounded-2xl overflow-hidden max-w-sm bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imageUrl} alt="Preview" className="w-full h-auto object-cover" />
                    <button
                        type="button"
                        onClick={() => setImageUrl("")}
                        className="absolute top-2.5 right-2.5 bg-[#171622]/85 hover:bg-[#171622] text-white px-3 py-1.5 rounded-full text-xs font-semibold transition-colors backdrop-blur-sm"
                    >
                        Remove Image
                    </button>
                </div>
            ) : (
                <div className="border border-[#e8e2dc] rounded-2xl bg-[#fbf8f3] p-2 w-full">
                    <UploadDropzone
                        endpoint="clientUploads"
                        onUploadBegin={() => setIsUploading(true)}
                        onClientUploadComplete={(res) => {
                            if (res && res.length > 0) {
                                setImageUrl(res[0].url);
                            }
                            setIsUploading(false);
                        }}
                        onUploadError={(error: Error) => {
                            alert(`Upload failed: ${error.message}`);
                            setIsUploading(false);
                        }}
                        appearance={{
                            container:
                                "border-[#d6d4fa] bg-[#eeebff]/50 hover:bg-[#eeebff] transition-colors py-6 w-full rounded-xl",
                            label: "text-[#4857f5] hover:text-[#3b4ae8] font-bold",
                            allowedContent: "text-[#706e7a] mt-2 text-xs",
                            button:
                                "bg-[#4857f5] text-white mt-4 rounded-full px-5 py-2 text-xs font-bold ut-uploading:bg-[#4857f5]/60",
                        }}
                    />
                </div>
            )}

            <input type="hidden" name="imageUrl" value={imageUrl} />
        </div>
    );
}
