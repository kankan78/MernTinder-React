import { useEffect, useState, useCallback, useRef } from "react";
import { io } from "socket.io-client"
import debounce from "../utils/polyfill";

const socket = io("http://localhost:7000");

const Editor = function(){
    const [text, setText] = useState("");

    useEffect(()=>{
        socket.on("load-document", data=>{
            setText(data);
        });

        socket.on("receive-changes", text=>{
            setText(text)
        })

        return ()=>{
            socket.off("receive-changes");
        }
    },[])

    // Create a single debounced function instance
    const debouncedSave = useRef(
        debounce((value) => {
            socket.emit("save-changes", value);
        }, 1000)
    );

    const handleChange = useCallback((e) => {
        const value = e.target.value;
        setText(value);
        debouncedSave.current(value);
    }, []);

    return (
        <div style={{ padding: "5px" }}>
            <h2>📝 Collab Editor</h2>
            <textarea
                value={text}
                onChange={handleChange}
                rows={12}
                cols={12}
                style={{ fontSize: "16px", width: "100%", background: "#fff", color:"#000" }}
            >
            </textarea>
        </div>
    )
}

export default Editor;