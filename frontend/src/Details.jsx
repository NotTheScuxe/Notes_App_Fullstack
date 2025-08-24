import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import api from "./lib/axios";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";
import toast from "react-hot-toast";

export default function Details() {

    const [note, setNote] = useState("");
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();

    const { id } = useParams();

    const handleDelete = async () => {
        if(!window.confirm("Are you sure you want to delete this note")) return;

        setLoading(true);
        try{
            await api.delete(`/notes/${id}`);
            toast.success("Note deleted successfully");
            navigate("/");
        }
        catch(error)
        {
            console.log("Error deleting the note");
            toast.error("Note deletion was unsuccessful");
        }
        finally{
            setLoading(false);
        }
    }

    const handleSave = async () => {
        if(!note.title.trim() || !note.content.trim())
        {
            toast.error("All fields must be complete");
            return;
        }

        setSaving(true);

        try {

            await api.put(`/notes/${id}`, note);
            toast.success("Note updated succesfully");
            navigate("/");

        } catch (error) {
            console.lo("Error saving the note");
            toast.error("Error saving the note")
        }
        finally{
            setSaving(false);
        }
    }

    useEffect(() => {
        setLoading(true);
        const fetchNote = async () => {
            try {
                const res = await api.get(`/notes/${id}`);
                setNote(res.data);
            }
            catch (error) {
                toast.error("Error showing the note");
                console.log("Error: note could not be opened!");
            }
            finally {
                setLoading(false);
            }
        }

        fetchNote();
    }, [id]);

    console.log({ note });

    if (loading) {
        return (<div className="min-h-screen bg-base-200 flex items-center justify-center">
            <LoaderIcon className="animate-spin size-10" />
        </div>)
    }

    return (<>
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-6">
                        <Link to={"/"} className="btn btn-ghost">
                            <ArrowLeftIcon className="size-5">
                            </ArrowLeftIcon>
                            Back to notes
                        </Link>
                        <button className="btn btn-error btn-outline" onClick={(e) => handleDelete(e, note._id)}>
                            <Trash2Icon className="size-5" />
                            Delete note
                        </button>
                    </div>

                    <div className="card bg-base-100">
                        <div className="card-body">
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Title</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Note title"
                                    className="input input-bordered"
                                    value={note.title}
                                    onChange={(e) => setNote({ ...note, title: e.target.value })}
                                />
                            </div>

                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Content</span>
                                </label>
                                <textarea
                                    placeholder="Write your note here..."
                                    className="textarea textarea-bordered h-32"
                                    value={note.content}
                                    onChange={(e) => setNote({ ...note, content: e.target.value })}
                                />
                            </div>

                            <div className="card-actions justify-end">
                                <div className="btn btn-primary" disabled={saving} onClick={() => handleSave()}>
                                    {saving?"Saving...":"Save changes"}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>)
}