import Link from "next/link"

const Nav = () => {
  return (
    <div className='text-white'>
        <div className='flex flex-row  gap-15'>
            <span>Logo</span>
            <ul className='flex flex-row gap-10'>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/blog">Blog Post</Link>
                </li>
                <li>
                    <Link href="/about">About</Link>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Nav