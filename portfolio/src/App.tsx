function App() {
  return (
    <>
      <header>
        <h1>Accessibility Engineer Portfolio</h1>
      </header>
      <main>
        <h2>Felicia Brenner | Accessibility Engineer</h2>
        <p>
          I believe that access to the internet should be for everyone
          regardless of their ability. Finding ways to achieve this is something
          I enjoy as an Accessibility Engineer.
        </p>
        <h3>Project One</h3>
        <h4>The Challenge</h4>
        <p>
          For user interface components with visible labels, the accessible name
          (what a screen reader announces) must contain the visible text.
        </p>
        <h4>What I Did:</h4>
        <ul>
          <li>
            Optimized our link wrapper so the aria-label attribute can be added
            or removed based on the need.
          </li>
          <li>
            Removed the aria-label from links that already includes visual text.
          </li>
          <li>
            Used the link wrapper for icon image links and added aria-label to
            give non text links in an accessible name.
          </li>
        </ul>
        <h4>Impact:</h4>
        <ul>
          <li>This link wrapper is used on links across our application.</li>
          <li>
            By removing the aria-label from links with visual text avoids
            repeating on screenreaders
          </li>
          <li>
            Allows the aria-label to remain on non text links so these links may
            still have an accessible name.
          </li>
        </ul>
      </main>
    </>
  );
}

export default App