import Cart from '../service/Cart';
import Movie from '../domain/Movie';

test('new card should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test('add movie', () => {
  const cart = new Cart();
  const movieTerminator = new Movie(1, 'Terminator', 1988, 'USA', 'Come with me ...', ['action', 'fantastic'], 180, 12)

  cart.add(movieTerminator)

  expect(cart.items.length).toBe(1);
});


