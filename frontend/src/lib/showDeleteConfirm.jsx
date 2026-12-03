import toast from "react-hot-toast";

// Delete se pehle confirmation toaster dikhata hai.
// "Delete" button dabane par onConfirm function chalta hai.
export default function showDeleteConfirm(onConfirm) {
  toast(
    (t) => (
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">
          Are you sure you want to delete this application?
        </p>
        <div className="flex justify-end gap-2">
          <button
            className="rounded-md bg-gray-200 px-3 py-1 text-sm hover:bg-gray-300"
            onClick={() => toast.dismiss(t.id)}
          >
            Cancel
          </button>
          <button
            className="rounded-md bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
            onClick={() => {
              toast.dismiss(t.id);
              onConfirm();
            }}
          >
            Delete
          </button>
        </div>
      </div>
    ),
    { duration: Infinity },
  );
}
