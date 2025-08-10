import { useState, useEffect } from "react"
import axios from "axios"
import Spinner from "../components/Spinner"
import { Link } from "react-router-dom"
import { AiOutlineEdit, AiOutlineDelete } from "react-icons/ai"
import { BsInfoCircle } from "react-icons/bs"
import { MdOutlineAddBox } from "react-icons/md"

const Home = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    axios
      .get("http://localhost:4000/books")
      .then((response) => {
        setBooks(response.data.books)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching books:", error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center">
      {/* Header */}
      <div className="flex justify-between items-center w-full max-w-6xl mb-8 text-white">
        <h1 className="text-4xl font-bold drop-shadow-lg">📚 Book List</h1>
        <Link
          to="/books/create"
          className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 transition-all rounded-lg shadow-lg hover:shadow-xl"
        >
          <MdOutlineAddBox className="text-2xl text-white" />
          <span className="hidden sm:inline">Add Book</span>
        </Link>
      </div>

      {/* Loading */}
      {loading ? (
        <Spinner />
      ) : (
        <div className="overflow-x-auto w-full max-w-6xl">
          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-xl overflow-hidden">
            <table className="w-full text-sm text-white">
              <thead className="bg-white/20 backdrop-blur-md border-b border-white/30">
                <tr>
                  <th className="py-3 px-4 text-left">No</th>
                  <th className="py-3 px-4 text-left">Title</th>
                  <th className="py-3 px-4 text-left max-md:hidden">Author</th>
                  <th className="py-3 px-4 text-left max-md:hidden">Publish Year</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book, index) => (
                  <tr
                    key={book._id}
                    className="hover:bg-white/20 hover:backdrop-blur-xl transition-all cursor-pointer"
                  >
                    <td className="py-3 px-4">{index + 1}</td>
                    <td className="py-3 px-4 font-medium">{book.title}</td>
                    <td className="py-3 px-4 max-md:hidden">{book.author}</td>
                    <td className="py-3 px-4 max-md:hidden">{book.publishYear}</td>
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-4 text-white">
                        <Link
                          to={`/books/detail/${book._id}`}
                          className="hover:scale-110 transition-transform"
                          title="View Details"
                        >
                          <BsInfoCircle className="text-2xl text-green-400 hover:text-green-600" />
                        </Link>
                        <Link
                          to={`/books/update/${book._id}`}
                          className="hover:scale-110 transition-transform"
                          title="Edit Book"
                        >
                          <AiOutlineEdit className="text-2xl text-yellow-400 hover:text-yellow-600" />
                        </Link>
                        <Link
                          to={`/books/delete/${book._id}`}
                          className="hover:scale-110 transition-transform"
                          title="Delete Book"
                        >
                          <AiOutlineDelete className="text-2xl text-red-400 hover:text-red-600" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
                {books.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-300 italic">
                      No books found. Start adding some!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
