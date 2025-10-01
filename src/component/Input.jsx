/**
 * 
 *  @param {InputProps} props - Props untuk komponen input
 * @returns 
 */

const Input = ({ ...props }) => {
 
  return (
    <>
      <input
        {...props}
        
        className="w-full mt-1 pl-3 pr-4 py-2.5 border border-gray-300 rounded-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition text-sm bg-white"
      />
    </>
  );
};

export default Input;
