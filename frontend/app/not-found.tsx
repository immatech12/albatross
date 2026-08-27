import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-editorial py-24 md:py-36 text-center space-y-6">
      <span className="section-label">Atlas Error 404</span>
      <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#0D0D0D]">
        Uncharted Territory
      </h1>
      <p className="font-sans text-base sm:text-lg text-[#717171] max-w-lg mx-auto font-light leading-relaxed">
        The destination, journal dispatch, or landmark you are looking for does not exist or has been relocated within the archive.
      </p>
      <div className="pt-4 flex justify-center gap-4">
        <Link href="/" className="btn-teal text-xs">
          Return to Almanac
        </Link>
        <Link href="/destinations" className="btn-outline text-xs">
          Explore Destinations
        </Link>
      </div>
    </div>
  );
}
