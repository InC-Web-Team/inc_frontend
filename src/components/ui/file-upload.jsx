import { useRef } from "react";
import { useDropzone } from "react-dropzone";
import { IconPhoto, IconUpload } from "@tabler/icons-react";
import { cn } from "../../lib/utils";

export const FileUpload = ({ value, onChange, id = "collegeID", disabled, invalid, ...otherProps }) => {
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
				aria-invalid={invalid || undefined}
				disabled={disabled}
				onClick={() => fileInputRef.current?.click()}
				className={cn(
					"flex min-h-[88px] w-full items-center gap-4 rounded-lg border border-dashed border-white-100/25 bg-white-100/[0.03] px-5 py-5 text-left transition-colors duration-200 enabled:hover:border-orange-100 enabled:hover:bg-white-100/[0.06] disabled:opacity-60",
					isDragActive && "border-orange-100"
				)}
			>
				<span className="grid size-12 shrink-0 place-items-center rounded-lg bg-white-100/10" aria-hidden="true">
					{value ? <IconPhoto /> : <IconUpload />}
				</span>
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
