import { profile } from "@data/profile";
import portrait from "@assets/profile/william-garcia.png";

export function WorkspacePreview() {
  return (
    <aside className="workspace-card" aria-label="Perfil de William García" data-intro>
      <img
        className="hero-portrait"
        src={portrait}
        alt={`Retrato de ${profile.name}`}
        width="1200"
        height="896"
      />

      <div className="terminal-code" aria-label="Mi enfoque y forma de trabajar">
        <p data-terminal-line>
          <span>const</span> william = {"{"}
        </p>

        {profile.terminal.map((entry, index) => (
          <p data-terminal-line key={entry.key}>
            &nbsp; {entry.key}: <em>"{entry.value}"</em>
            {index < profile.terminal.length - 1 ? "," : ""}
          </p>
        ))}
        <p data-terminal-line>{"}"};</p>
      </div>
    </aside>
  );
}
