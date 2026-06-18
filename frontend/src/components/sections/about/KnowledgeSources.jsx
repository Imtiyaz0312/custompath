import { knowledgeSourcesData } from "../../../data/about/constants";

function BookCover({ book }) {
  return (
    // Hardcoded width w-[220px] hata kar w-full kar diya hai
    <div className="flex flex-col items-center w-full">
      <div className="w-full lg:w-[220px] rounded-md overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-[#E5E7EB] transition-transform duration-300 ease-out hover:-translate-y-1.5">
        {book.cover ? (
          <img
            src={book.cover}
            alt={`${book.title} by ${book.author}`}
            className="w-full h-auto object-fill aspect-[2/3]"
          />
        ) : (
          <div className="w-full aspect-[2/3] bg-[#F5F8FF] flex items-center justify-center p-3 text-center">
            <span className="text-[#111827] text-xs font-semibold">{book.title}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function KnowledgeSources() {
  const { heading, eyebrow, description, books } = knowledgeSourcesData;

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl text-[#111827] leading-tight mb-3">{heading}</h2>
        <span className="text-[#64748B] text-xs uppercase tracking-wider block mb-5">
          {eyebrow}
        </span>
        <p className="text-[#374151] text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      {/* Desktop / tablet — single row of 5 */}
      {/* Tablet ke liye gap-3 aur lg me gap-12 add kiya taaki overlap na ho */}
      <div className="hidden sm:flex justify-center items-end gap-3 md:gap-8 lg:gap-16 max-w-5xl mx-auto">
        {books.map((book, index) => {
          // U-Shape Logic
          const isOuter = index === 0 || index === books.length - 1;
          const isInner = index === 1 || index === books.length - 2;

          let positionClass = "mb-0"; // Center book (baseline)
          if (isOuter) {
            positionClass = "mb-6 md:mb-12"; // First and Last books (Sabse upar)
          } else if (isInner) {
            positionClass = "mb-3 md:mb-6"; // Second and Second-last books (Thoda upar)
          }

          return (
            <div
              key={book.id}
              // Tablet ke liye max-width kam ki hai (max-w-[120px]) taaki screen se bahar na jaye
              className={`flex-1 w-full max-w-[120px] md:max-w-[150px] lg:max-w-[180px] transition-all duration-300 ${positionClass}`}
            >
              <BookCover book={book} />
            </div>
          );
        })}
      </div>

      {/* Mobile — 3 then 2, centered, no wrapping/carousel */}
      {/* Container ki width fix ki hai taaki grid perfectly align rahe */}
      <div className="sm:hidden grid grid-cols-3 gap-3 max-w-[320px] mx-auto">
        {books.slice(0, 3).map((book) => (
          <div key={book.id} className="w-full">
            <BookCover book={book} />
          </div>
        ))}
      </div>
      
      {/* Bottom row me w-[30%] lagaya hai taaki upar wale 3 columns ke exactly size ka rahe */}
      <div className="sm:hidden flex justify-center gap-3 max-w-[320px] mx-auto mt-3">
        {books.slice(3, 5).map((book) => (
          <div key={book.id} className="w-[30%]">
            <BookCover book={book} />
          </div>
        ))}
      </div>
    </section>
  );
}