import { mockRestaurants } from "./mockData";
export const fetchRestaurants = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: mockRestaurants });
    }, 500);
  });
};

// export const fetchRestaurantDetails = ({id}) => {
//   console.log(id);
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const restaurant = mockRestaurants.find((each) => each.id === id);
//       console.log(restaurant);

//       resolve({ data: restaurant });
//     }, 500);
//   });
// };
