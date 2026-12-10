import { useCart } from "../../context/useCart";
import type { ShopCourse } from "./data";

// Whether a course is in the cart, and a function to add it.
export const useCourseInCart = (course: ShopCourse) => {
  const { state, dispatch } = useCart();
  const inCart = state.items.some((i) => i.id === course.id);
  const add = () =>
    dispatch({ type: "ADD_TO_CART", payload: { id: course.id, name: course.name, image: course.image, instructor: course.instructor, price: course.price, duration: course.duration } });
  return { inCart, add };
};
