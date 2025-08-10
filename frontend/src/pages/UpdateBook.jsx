import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import BackButton from "../components/BackButton"
import Spinner from "../components/Spinner"
import axios from "axios"

const UpdateBook = () => {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [publishYear, setPublishYear] = useState("")
  const [loading, setLoading] = useState(false)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    axios
      .get(`http://localhost:4000/books/${id}`)
      .then((response) => {
        setTitle(response.data.book.title)
        setAuthor(response.data.book.author)
        setPublishYear(response.data.book.publishYear)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching book:", error)
        setLoading(false)
      })
  }, [id])

  const handleEditBook = () => {
    const data = { title, author, publishYear }
    setLoading(true)
    axios
      .put(`http://localhost:4000/books/${id}`, data)
      .then(() => {
        setLoading(false)
        navigate("/")
      })
      .catch((error) => {
        console.error("Error updating book:", error)
        setLoading(false)
      })
  }

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center">
      <BackButton />
      <h1 className="text-4xl font-bold text-white drop-shadow-lg my-6">
        ✏️ Edit Book
      </h1>

      {loading ? (
        <Spinner />
      ) : (
        <div
          className="max-w-xl w-full mx-auto
            bg-white/10 backdrop-blur-lg
            border border-white/20
            rounded-2xl shadow-xl
            p-6
            transition-all hover:shadow-2xl hover:bg-white/20"
        >
          {/* Title */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white drop-shadow mb-2">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm text-white
                focus:ring-2 focus:ring-sky-400 focus:outline-none"
            />
          </div>

          {/* Author */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white drop-shadow mb-2">
              Author
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm text-white
                focus:ring-2 focus:ring-sky-400 focus:outline-none"
            />
          </div>

          {/* Publish Year */}
          <div className="mb-6">
            <label className="block text-lg font-semibold text-white drop-shadow mb-2">
              Publish Year
            </label>
            <input
              type="number"
              value={publishYear}
              onChange={(e) => setPublishYear(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm text-white
                focus:ring-2 focus:ring-sky-400 focus:outline-none"
            />
          </div>

          {/* Update Button */}
          <button
            onClick={handleEditBook}
            className="w-full py-3 bg-sky-600/80 hover:bg-sky-700/90 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            Update Book
          </button>
        </div>
      )}
    </div>
  )
}

export default UpdateBook
