import { useState } from "react"
import BackButton from "../components/BackButton"
import Spinner from "../components/Spinner"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const CreateBook = () => {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [publishYear, setPublishYear] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSavebook = () => {
    const data = { title, author, publishYear }
    setLoading(true)
    axios
      .post("http://localhost:4000/books", data)
      .then(() => {
        setLoading(false)
        navigate("/")
      })
      .catch((error) => {
        console.error("Error saving book:", error)
        setLoading(false)
      })
  }

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center">
      <BackButton />
      <h1 className="text-3xl my-6 font-semibold text-white drop-shadow-lg">
        Create Book
      </h1>
      {loading ? (
        <Spinner />
      ) : (
        <div
          className="flex flex-col
            w-full max-w-xl
            bg-white/10 backdrop-blur-lg
            border border-white/20
            rounded-2xl shadow-xl
            p-6 mx-auto
            transition-all hover:shadow-2xl hover:bg-white/20"
        >
          <div className="my-4">
            <label className="text-lg mr-4 text-white drop-shadow">Title</label>
            <input
              type="text"
              className="border border-white/30 bg-white/20 text-white px-4 py-2 w-full rounded-lg
                focus:outline-none focus:ring-2 focus:ring-sky-300
                backdrop-blur-sm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="my-4">
            <label className="text-lg mr-4 text-white drop-shadow">Author</label>
            <input
              type="text"
              className="border border-white/30 bg-white/20 text-white px-4 py-2 w-full rounded-lg
                focus:outline-none focus:ring-2 focus:ring-sky-300
                backdrop-blur-sm"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="my-4">
            <label className="text-lg mr-4 text-white drop-shadow">Publish Year</label>
            <input
              type="number"
              className="border border-white/30 bg-white/20 text-white px-4 py-2 w-full rounded-lg
                focus:outline-none focus:ring-2 focus:ring-sky-300
                backdrop-blur-sm"
              value={publishYear}
              onChange={(e) => setPublishYear(e.target.value)}
            />
          </div>

          <button
            className="p-3 bg-sky-400 hover:bg-sky-500 transition-all duration-300 text-white rounded-lg shadow-md"
            onClick={handleSavebook}
          >
            Create Book
          </button>
        </div>
      )}
    </div>
  )
}

export default CreateBook
