export function Tokenomics() {
  return (
    <section className="relative bg-white">
      {/* Total supply section */}
      <div className="relative border-t-[0.5rem] md:border-t-[0.7rem] border-black py-12 md:py-20">
        <h3 className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 md:px-12 pb-1 whitespace-nowrap text-center bg-white z-10 text-2xl md:text-4xl font-black uppercase">
          Features
        </h3>
        <div className="site-max">
          <div className="title-xxl text-center">Unlimited Creativity</div>
        </div>
      </div>

      {/* Feature grid */}
      <div className="relative flex flex-col md:flex-row">
        <div className="relative flex-1 border-t-[0.5rem] md:border-t-[0.7rem] md:border-r-[0.35rem] border-black pt-12 md:pt-20 pb-12 md:pb-20">
          <h3 className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 md:px-12 pb-1 bg-white z-10 whitespace-nowrap text-center text-xl md:text-3xl font-black uppercase">
            Easy Design
          </h3>
          <div className="site-max">
            <div className="title-xl text-center">100%</div>
            <p className="text-center mt-4 text-lg md:text-xl">Intuitive Interface</p>
          </div>
        </div>

        <div className="relative flex-1 border-t-[0.5rem] md:border-t-[0.7rem] md:border-l-[0.35rem] border-black pt-12 md:pt-20 pb-12 md:pb-20">
          <h3 className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 md:px-12 pb-1 bg-white z-10 whitespace-nowrap text-center text-xl md:text-3xl font-black uppercase">
            Cloud Storage
          </h3>
          <div className="site-max">
            <div className="title-xl text-center">∞</div>
            <p className="text-center mt-4 text-lg md:text-xl">Unlimited Space</p>
          </div>
        </div>
      </div>

      {/* Additional features */}
      <div className="relative border-t-[0.5rem] md:border-t-[0.7rem] border-black py-12 md:py-20">
        <h3 className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 md:px-12 pb-1 bg-white z-10 whitespace-nowrap text-center text-xl md:text-3xl font-black uppercase">
          Share Anywhere
        </h3>
        <div className="site-max">
          <div className="title-xl text-center">Social Ready</div>
          <p className="text-center mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            Export your mems in any format and share them across all your favorite platforms
          </p>
        </div>
      </div>
    </section>
  )
}
