import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "react-router-dom"
import BackButton from "../components/BackButton"
import Spinner from "../components/Spinner"

const ShowBooks = () => {
  const [book, setBook] = useState({})
  const [loading, setLoading] = useState(false)
  const { id } = useParams()

  useEffect(() => {
    setLoading(true)
    axios
      .get(`http://localhost:4000/books/${id}`)
      .then((response) => {
        setBook(response.data.book)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching book details:", error)
        setLoading(false)
      })
  }, [id])

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center">
      <BackButton />

      <h1 className="text-4xl font-bold text-white drop-shadow-lg my-6">
        📖 Book Details
      </h1>

      {loading ? (
        <Spinner />
      ) : (
        <div
          className="max-w-2xl w-full mx-auto
          bg-white/10 backdrop-blur-lg
          border border-white/20
          rounded-2xl shadow-xl
          p-6
          transition-all hover:shadow-2xl hover:bg-white/20"
        >
          <div className="space-y-4">
            <DetailRow label="ID" value={book._id} />
            <DetailRow label="Title" value={book.title} />
            <DetailRow label="Author" value={book.author} />
            <DetailRow label="Publish Year" value={book.publishYear} />
            <DetailRow
              label="Created Time"
              value={book.createdAt ? new Date(book.createdAt).toLocaleString() : "—"}
            />
            <DetailRow
              label="Updated Time"
              value={book.updatedAt ? new Date(book.updatedAt).toLocaleString() : "—"}
            />
          </div>
        </div>
      )}
    </div>
  )
}

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-center py-3 px-4 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 shadow-sm">
    <span className="text-lg font-semibold text-white drop-shadow">{label}</span>
    <span className="text-white font-medium drop-shadow">{value || "—"}</span>
  </div>
)

export default ShowBooks
