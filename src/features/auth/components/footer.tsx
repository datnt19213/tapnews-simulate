import Link from "next/link";

export const AuthFooter = () => {
  return (
    <footer className="z-1 pb-4">
      <nav>
        <ul className="text-[12px] mx-auto pb-6 mb-4 flex flex-row flex-wrap justify-center gap-3 text-muted-foreground">
          <li>© 2025 Daily Dev Ltd.</li>
          <li>
            <Link
              href="/content-guidelines"
              target="_blank"
              rel="noopener noreferrer"
            >
              Guidelines
            </Link>
          </li>
          <li>
            <Link href="/posts">Explore</Link>
          </li>
          <li>
            <Link href="/tags">Tags</Link>
          </li>
          <li>
            <Link href="/sources">Sources</Link>
          </li>
          <li>
            <Link href="/squads">Squads</Link>
          </li>
          <li>
            <Link href="/users">Leaderboard</Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
};
