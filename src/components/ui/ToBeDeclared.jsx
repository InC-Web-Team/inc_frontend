export const ToBeDeclared = ({ title, children }) => (
  <div className="w-full max-w-3xl mx-auto bg-gradient-to-r from-dark-blue via-light-blue to-orange-100 p-px">
    <div className="bg-tertiary px-6 py-14 flex flex-col items-center gap-4 text-center">
      <h3 className="sm:text-4xl text-2xl font-bold text-white-100">{title}</h3>
      <p className="sm:text-lg text-secondary">{children}</p>
    </div>
  </div>
);
