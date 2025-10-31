export const MoodBoardItem = ({ color, image, description }) => {
  return (
    <div className="mood-board-item" style={{ backgroundColor: color }}>
      <img className="mood-board-image" src={image} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  );
};

export const MoodBoard = () => {
  return (
    <div>
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      <div className="mood-board">
        <MoodBoardItem
          color="green"
          image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
          description="Pathway"
        />
        <MoodBoardItem
          color="purple"
          image="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg"
          description="Shore"
        />
        <MoodBoardItem
          color="blue"
          image="https://cdn.freecodecamp.org/curriculum/labs/grass.jpg"
          description="Grass"
        />
        <MoodBoardItem
          color="pink"
          image="https://cdn.freecodecamp.org/curriculum/labs/ship.jpg"
          description="Ship"
        />
        <MoodBoardItem
          color="orange"
          image="https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg"
          description="Santorini"
        />
        <MoodBoardItem
          color="grey"
          image="https://cdn.freecodecamp.org/curriculum/labs/pigeon.jpg"
          description="Pigeon"
        />
      </div>
    </div>
  );
};
