/** @format */
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { FiImage, FiX } from "react-icons/fi";
import { RotatingLines } from "react-loader-spinner";
import { toast } from "@heroui/react";
import axios from "axios";
import { createPost } from "../../../api/posts";

function CreatePost({ onCreated }: { onCreated: () => void }) {
  const [body, setBody] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Free the preview URL when it changes or when the component unmounts
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the user pick the same file again
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.danger("Please choose an image file");
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!body.trim() && !image) {
      toast.danger("Write something or add an image");
      return;
    }

    const formData = new FormData();
    if (body.trim()) formData.append("body", body.trim());
    if (image) formData.append("image", image);

    setIsSubmitting(true);
    try {
      await createPost(formData);
      toast.success("Post published");
      setBody("");
      removeImage();
      onCreated(); // tell Home to reload the feed
    } catch (error) {
      toast.danger(
        axios.isAxiosError(error) ? (error.response?.data?.message ?? "Something went wrong") : "Something went wrong",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='rounded-2xl bg-white p-4 shadow-sm'>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="What's on your mind?"
        aria-label='Post text'
        rows={3}
        className='w-full resize-none rounded-xl bg-slate-50 p-3 outline-none focus:bg-white focus:ring-1 focus:ring-[#70263F]'
      />

      {/* Image preview */}
      {preview && (
        <div className='relative mt-3'>
          <img src={preview} alt='Selected' className='max-h-72 w-full rounded-xl object-cover' />
          <button
            type='button'
            onClick={removeImage}
            aria-label='Remove image'
            className='absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white'>
            <FiX />
          </button>
        </div>
      )}

      <div className='mt-3 flex items-center justify-between'>
        <input ref={fileInputRef} type='file' accept='image/*' onChange={handleFileChange} className='hidden' />
        <button
          type='button'
          onClick={() => fileInputRef.current?.click()}
          className='flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-100'>
          <FiImage /> Photo
        </button>

        <button
          type='submit'
          disabled={isSubmitting}
          className='flex items-center gap-2 rounded-full bg-[#70263F] px-6 py-2 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60'>
          {isSubmitting ? (
            <>
              <RotatingLines visible={true} height='20' width='20' strokeColor='white' strokeWidth='5' />
              Posting
            </>
          ) : (
            "Post"
          )}
        </button>
      </div>
    </form>
  );
}

export default CreatePost;
