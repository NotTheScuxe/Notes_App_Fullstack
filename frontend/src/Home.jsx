import { useState } from "react";
import Navbar from "./Components/Navbar";
import { useEffect } from "react";
import api from "./lib/axios.js";
import NoteCard from "./Components/NoteCard.jsx";

export default function Home(){

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchnotes = async () => {
            try{
            const res = await api.get("/notes");
            setNotes(res.data);
            console.log(res.data);
            }
            catch(error)
            {
                console.error("Error displaying data");
            }
        }

        fetchnotes();
    }, [])

    return(<>
        <div className="min-h-screen">
            <Navbar/>
            <div className="max-w-7xl p-4 mx-6">
                {loading && <div className="text-center text-primary py-10">Loading notes...</div>}

                {notes.length>0 &&
                (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {notes.map(note => 
                        <div>
                            <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                        </div>
                    )}
                </div>)                
                }
            </div>
        </div>
    </>)
}