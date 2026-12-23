import { useState } from "react";
import { Box, Button, Modal } from "@mui/material";
import { useLazyGetCollegeIDQuery } from "../../../app/services/adminAPI";
import Loader from "../../ui/Loader";

// Shows a private image: an identity card by the member's email, or a payment screenshot by the ticket or pid
const ImageModal = ({ id, title, buttonText = "Show Image", ...buttonProps }) => {
  const [open, setOpen] = useState(false);
  const [getImage, { data, isFetching, error }] = useLazyGetCollegeIDQuery();
  const url = data?.data;

  const handleOpen = () => {
    setOpen(true);
    getImage(id); // asked for each time, because the link stops working after 5 minutes
  };

  return (
    <>
      <Button onClick={handleOpen} {...buttonProps}>{buttonText}</Button>
      <Modal open={open} onClose={() => setOpen(false)} aria-labelledby="image-modal-title">
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "min(720px, 92vw)", maxHeight: "92vh", borderRadius: "12px", bgcolor: "#021720", color: "#FFF7E9", p: 3, display: "flex", flexDirection: "column", gap: 2, outline: "none" }}>
          <h2 id="image-modal-title" className="break-words text-lg font-semibold">{title}</h2>
          <div className="grid min-h-[160px] place-items-center">
            {isFetching ? <Loader />
              : error ? <p role="alert">{error.status === 404 ? "No image was uploaded for this entry." : "The image could not be loaded. Please try again."}</p>
              : url && <img src={url} alt={title} className="max-h-[68vh] w-full object-contain" />}
          </div>
          <div className="flex justify-end gap-3">
            {!isFetching && url?.startsWith("http") && <Button href={url} target="_blank" rel="noopener noreferrer">Open full size</Button>}
            <Button onClick={() => setOpen(false)} variant="outlined" sx={{ borderRadius: "8px" }}>Close</Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

// Entries that did not have to pay carry a word (PICT, INTERNATIONAL, TECHFIESTA) in place of a transaction ID
export const paymentScreenshotColumn = (idField) => ({
  field: "paymentScreenshot",
  headerName: "Payment Screenshot",
  minWidth: 170,
  flex: 1,
  sortable: false,
  filterable: false,
  disableExport: true,
  renderCell: ({ row }) => /^\d+$/.test(row.paymentId)
    ? <ImageModal id={row[idField]} title={`Payment of ${row[idField]}, transaction ID ${row.paymentId}`} buttonText="View Payment" variant="outlined" sx={{ borderRadius: "8px" }} />
    : <span className="text-slate-400">Not required</span>,
});

export default ImageModal;
