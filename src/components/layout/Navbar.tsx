import Link from "next/link"

export default function Navbar() {
  return(
      <div>
        <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 px-6 py-3 backdrop-blur-md rounded-full shadow-lg">
         <Link href="/" className="p-2 rounded-full hover:border">home</Link>
         <Link href="/articles" className="p-2 rounded-full hover:border">articles</Link>
         <Link href="/about" className="p-2 rounded-full hover:border">about us</Link>
       </nav>
    </div> 
  )
}
