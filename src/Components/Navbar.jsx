/** @format */

// /** @format */

// import { Link } from "react-scroll";

// export default function Navbar() {
//   return (
//     <nav className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-md text-white py-4 z-50">
//       <ul className="flex justify-center space-x-8 uppercase text-sm">
//         {["About", "Projects", "Experience", "Certifications", "Contact"].map(
//           (item) => (
//             <li key={item}>
//               <Link
//                 to={item.toLowerCase()}
//                 smooth={true}
//                 duration={500}
//                 className="cursor-pointer hover:text-blue-400 transition"
//               >
//                 {item}
//               </Link>
//             </li>
//           ),
//         )}
//       </ul>
//     </nav>
//   );
// }

import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-md text-white py-4 z-50">
      <ul className="flex justify-center space-x-8 uppercase text-sm">
        {["About", "Projects", "Experience", "Certifications", "Contact"].map(
          (item) => (
            <li key={item}>
              <Link
                to={item.toLowerCase()}
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-blue-400 transition"
              >
                {item}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
