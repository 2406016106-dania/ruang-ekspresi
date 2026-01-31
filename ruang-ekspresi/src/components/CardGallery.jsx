function CardGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
      <div className="bg-gray-100 rounded-xl p-6 hover:shadow">
        Card 1
      </div>
      <div className="bg-gray-100 rounded-xl p-6 hover:shadow">
        Card 2
      </div>
      <div className="bg-gray-100 rounded-xl p-6 hover:shadow">
        Card 3
      </div>
    </div>
  )
}

export default CardGallery
