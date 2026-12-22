import { useRef } from "react";
import { useDropzone } from "react-dropzone";
import { IconPhoto, IconUpload } from "@tabler/icons-react";
import { cn } from "../../lib/utils";

export const FileUpload = ({ value, onChange, id = "collegeID", disabled, ...otherProps }) => {
	const fileInputRef = useRef(null);

	const { getRootProps, isDragActive } = useDropzone({
		multiple: false,
		noClick: true,
		noKeyboard: true,
		disabled,
		onDrop: (files) => { if (files.length) onChange(files) },
	});

	return (
		<div {...getRootProps()} role={undefined} tabIndex={undefined}>
			<input
				{...otherProps}
				ref={fileInputRef}
				id={id}
				name="collegeID"
				type="file"
				accept="image/*"
				disabled={disabled}
				// clearing the value lets the same file be chosen again for the next member
				onChange={(e) => { if (e.target.files.length) onChange([...e.target.files]); e.target.value = ""; }}
				className="hidden"
			/>
			<button
				type="button"
				disabled={disabled}
				onClick={() => fileInputRef.current?.click()}
				className={cn(
					"flex min-h-[88px] w-full items-center gap-4 rounded-lg border border-dashed border-slate-500 bg-black-100 px-4 py-4 text-left transition-colors duration-200 enabled:hover:border-light-blue disabled:opacity-60",
					isDragActive && "border-orange-100"
				)}
			>
				{value ? <IconPhoto className="shrink-0 text-light-blue" aria-hidden="true" /> : <IconUpload className="shrink-0 text-light-blue" aria-hidden="true" />}
				<span className="min-w-0">
					<span className={cn("block font-medium", value && "truncate")}>
						{value ? value.name : isDragActive ? "Release to add the image" : "Choose an image or drop it here"}
					</span>
					<span className="block text-sm text-slate-300">
						{value ? `${Math.ceil(value.size / 1024)} KB. Select to replace.` : "Maximum file size 512 KB"}
					</span>
				</span>
			</button>
		</div>
	);
};
