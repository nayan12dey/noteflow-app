

import React from 'react';

const Banner = () => {
    return (


        <div className="bg-[#EEEDFE] px-6 md:px-12 py-14 flex items-center justify-center min-h-[280px] rounded-2xl text-center">
  
  <div className="max-w-2xl">
    <span className="text-xl font-medium text-[#534AB7]">
      Your personal notebook
    </span>

    <h1 className="text-3xl md:text-5xl font-bold text-[#26215C] mt-3 mb-4 leading-tight">
      Capture ideas.<br />
      Stay organised.<br />
      Never forget.
    </h1>

    <p className="text-[#534AB7] mb-6 text-base md:text-lg">
      Write, organise and revisit your thoughts — all in one clean, simple space.
    </p>

    <div className="flex flex-wrap justify-center gap-3">
      <button
        onClick={() => navigate("/notes/new")}
        className="btn btn-primary px-6 py-2 cursor-pointer"
      >
        Get started
      </button>

      <button
        onClick={() => navigate("/notes")}
        className="btn btn-soft btn-primary border border-[#534AB7] px-6 py-2 cursor-pointer"
      >
        View all notes
      </button>
    </div>
  </div>

</div>
    );
};

export default Banner;