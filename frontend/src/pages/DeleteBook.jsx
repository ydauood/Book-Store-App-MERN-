import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import BackButton from "../components/BackButton"
import Spinner from "../components/Spinner"
import axios from "axios"

const DeleteBook = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { id } = useParams()

  const handleDeleteBook = () => {
    setLoading(true)
    axios
      .delete(`http://localhost:4000/books/${id}`)
      .then(() => {
        setLoading(false)
        navigate("/")
      })
      .catch((error) => {
        console.error("Error deleting book:", error)
        setLoading(false)
      })
  }

  return (
    <div className="p-4 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center">
      <BackButton />
      <h1 className="text-3xl my-6 text-white font-semibold">Delete Book</h1>

      {loading ? (
        <Spinner />
      ) : (
        <div className="flex flex-col items-center w-[600px] p-8 mx-auto 
                        rounded-2xl border border-white/20 
                        bg-white/10 backdrop-blur-lg shadow-xl">
          <h3 className="text-2xl text-white mb-4 text-center">
            Are you sure you want to delete this book?
          </h3>
          <button
            onClick={handleDeleteBook}
            className="p-4 bg-red-600 hover:bg-red-700 text-white m-4 w-full rounded-lg font-semibold transition-all duration-200"
          >
            Yes, Delete This Book
          </button>
        </div>
      )}
    </div>
  )
}

export default DeleteBook
