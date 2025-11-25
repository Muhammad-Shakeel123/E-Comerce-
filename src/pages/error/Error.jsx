import { Link } from 'react-router-dom';

export default function Error() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center pt-28 pb-20">
      {/* Breadcrumb */}
      <div className="w-[1170px] text-sm text-gray-500 mb-10">
        <span className="hover:text-black">
          <Link to="/">Home</Link>
        </span>{' '}
        / <span className="text-black">404 Error</span>
      </div>

      {/* Heading */}
      <h1 className="text-[80px] font-bold text-black mb-6">404 Not Found</h1>

      {/* Message */}
      <p className="text-gray-500 text-lg mb-10">
        Your visited page not found. You may go home page.
      </p>

      {/* Button */}
      <Link
        to="/"
        className="px-8 py-3 bg-[#DB4444] text-white rounded-md text-lg hover:bg-[#c63b3b] transition"
      >
        Back to home page
      </Link>
    </div>
  );
}
