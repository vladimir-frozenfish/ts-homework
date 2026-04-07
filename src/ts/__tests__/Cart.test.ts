import Cart from '../service/Cart';
import Movie from '../domain/Movie';
import Book from '../domain/Book';

const movieTerminator = new Movie(1, 'Terminator', 1988, 'USA', 'Come with me ...', ['action', 'fantastic'], 180, 12)
const bookOnegin = new Book(2, 'Onegin', 'Pushkin', 20, 200)


test('new card should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test('add movie', () => {
  const cart = new Cart();
  
  cart.add(movieTerminator)

  expect(cart.items.length).toBe(1);
});

test('sum', () => {
  const cart = new Cart();
  
  cart.add(movieTerminator)
  cart.add(bookOnegin)

  expect(cart.sum()).toBe(32);
});

test('sum with discount', () => {
  const cart = new Cart();
  
  cart.add(movieTerminator)
  cart.add(bookOnegin)

  console.log(cart.sum())
  console.log(+((cart.sum() / 100 * (100 - 10)).toFixed(2)))

  // +((this.sum() / 100 * (100 - discount)).toFixed(2))

  expect(cart.sumWithDiscount(10)).toBeCloseTo(28.80);
});

test('remove item', () => {
  const cart = new Cart();
  
  cart.add(movieTerminator)
  cart.add(bookOnegin)

  cart.removeItem(1)

  expect(cart.items.length).toBe(1);
});
