import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { IconUpload } from "@tabler/icons-react";
import { cn } from "../../lib/utils";
import compressImage from "../../utils/compressImage";
import { FieldError } from "./FieldError";

// Chooses one image. onChange receives a file that is small enough to send.
export const FileUpload = ({ value, onChange, id, disabled, errorMessage }) => {
	const inputRef = useRef(null);
	const [preparing, setPreparing] = useState(false);
	const [problem, setProblem] = useState("");
	const [preview, setPreview] = useState(null);

	useEffect(() => {
		if (!value) return setPreview(null);
		const url = URL.createObjectURL(value);
		setPreview(url);
		return () => URL.revokeObjectURL(url);
	}, [value]);

	const choose = async (file) => {
		if (!file) return;
		setProblem("");
		setPreparing(true);
		try {
			onChange(await compressImage(file));
		} catch (error) {
			console.error(error);
			setProblem("This file could not be opened as an image. Please choose a JPG or PNG photo.");
		} finally {
			setPreparing(false);
		}
	};

	const { getRootProps, isDragActive } = useDropzone({
		multiple: false,
		noClick: true,
		noKeyboard: true,
		disabled: disabled || preparing,
		onDrop: ([file]) => choose(file),
	});

	const message = problem || (!value && errorMessage);

	return (
		<div {...getRootProps()} role={undefined} tabIndex={undefined}>
			<input
				ref={inputRef}
				id={id}
				type="file"
				accept="image/*"
				disabled={disabled || preparing}
				onChange={(e) => {
					choose(e.target.files[0]);
					// clearing the value lets the same file be chosen again for the next member
					e.target.value = "";
				}}
				className="hidden"
			/>
			<button
				type="button"
				aria-invalid={Boolean(message) || undefined}
				disabled={disabled || preparing}
				onClick={() => inputRef.current.click()}
				className={cn(
					"flex min-h-[104px] w-full items-center gap-5 rounded-lg border border-dashed border-white-100/25 bg-white-100/[0.03] p-4 text-left transition-colors duration-200 enabled:hover:border-orange-100 enabled:hover:bg-white-100/[0.06] disabled:opacity-60",
					value && "border-solid",
					isDragActive && "border-orange-100",
					message && "border-red-400"
				)}
			>
				{preview ? (
					<img src={preview} alt="Preview of the identity card" className="h-[72px] w-28 shrink-0 rounded-md bg-primary object-cover" />
				) : (
					<span className="grid size-12 shrink-0 place-items-center rounded-lg bg-white-100/10" aria-hidden="true"><IconUpload /></span>
				)}
				<span className="min-w-0" role="status">
					<span className={cn("block font-medium", value && !preparing && "truncate")}>
						{preparing ? "Preparing your image…" : value ? value.name : isDragActive ? "Release to add the image" : "Choose a photo or drop it here"}
					</span>
					<span className="mt-0.5 block text-sm text-slate-300">
						{value && !preparing ? "Ready to upload. Select to replace." : "JPG or PNG. Large photos are reduced for you."}
					</span>
				</span>
			</button>
			{message && <FieldError>{message}</FieldError>}
		</div>
	);
};
