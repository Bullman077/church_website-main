import {
    FaTshirt,
    FaChair,
    FaMusic,
    FaCalendarAlt,
    FaSearch,
    FaCommentDots,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaStar,
    FaShapes
} from 'react-icons/fa';


// Reusable base class
const iconClass = "text-slate-600 group-hover:text-indigo-600 transition";

export const IconTshirt = () => <FaTshirt className={`${iconClass} text-xl`} />;
export const IconChair = () => <FaChair className={`${iconClass} text-xl`} />;
export const IconMusic = () => <FaMusic className={`${iconClass} text-xl`} />;
export const IconCalendar = () => <FaCalendarAlt className={`${iconClass} text-lg`} />;
export const IconSearch = () => <FaSearch className={`${iconClass} text-xl`} />;
export const IconMessage = () => <FaCommentDots className={`${iconClass} text-xl`} />;
export const IconMapPin = () => <FaMapMarkerAlt className={`${iconClass} text-xl`} />;
export const IconShield = () => <FaShieldAlt className={`${iconClass} text-xl`} />;
export const IconStar = () => <FaStar className={`${iconClass} text-yellow-400`} />;
export const IconOther = () => <FaShapes className={`${iconClass} text-xl`} />;