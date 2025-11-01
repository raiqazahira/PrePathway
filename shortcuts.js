import { Card } from './Card';

const books = [
  { title: 'Refactoring UI', author: "Raiqa"},
  { title: 'Clean Code', author: "Raiqa"},
  { title: 'The Pragmatic Programmer', author: "Raiqa"},
  { title: 'Design Patterns', author: "Raiqa"}
];

function Library() {
  return (
    <div>
      <Card />
    </div>
  );
}

export default Library;
