import { poster } from "@/lib/poster";
import Link from "next/link";
import { resultsHref } from "@/components/landing/statements";
import { Reveal } from "@/components/ui/Reveal";
import { findings } from "@/data/lab";
import { pruning } from "@/data/notebook";
import { evaluationDefaults } from "@/data/runs";
import type { Count } from "@/data/types";
import { SECTIONS } from "./sections";
import "./glance.css";

/** "77–84" for counts out of the same number of tries, one per training seed. */
function span(counts: Count[]): { value: string; of: number } {
  const values = counts.map((count) => count.successes).sort((a, b) => a - b);
  const low = values[0];
  const high = values[values.length - 1];
  return { value: low === high ? `${low}` : `${low}–${high}`, of: counts[0]?.episodes ?? 100 };
}

/** The same policy at four checkpoints, separate from the earlier baseline test. */
function PickupResults() {
  const first = findings.find((entry) => entry.id === "expert-first");
  const expert = first?.rows.find((row) => row.reference);
  const scratch = first?.rows.find((row) => /from scratch/i.test(row.label));
  const training = findings.find((entry) => entry.id === "arrives-late");
  if (!training?.rows.length) return null;

  return (
    <section id="pickup-results" className="lab-pickup" aria-labelledby="pickup-heading">
      <h2 id="pickup-heading" className="glance-heading">When does the arm start picking up the right object?</h2>
      <p className="glance-lead">
        We tested saved versions of the same model on unfamiliar layouts as training progressed.
        Each bar shows how often the arm picked up the object named in the instruction.
      </p>
      <figure className="pickup-plot">
        <figcaption>Successful attempts by training stage</figcaption>
        <ul>
          {training.rows.map((row) => (
            <li key={row.label}>
              <span>{row.label.replace(", the final checkpoint", "").replace(" training samples", "")}</span>
              <span className="pickup-track" aria-hidden="true">
                <span style={{ width: `${row.percent}%` }} />
              </span>
              <strong>{row.result}</strong>
            </li>
          ))}
        </ul>
        <p>
          Each M stands for a million training samples. We tested the averaged model weights on {evaluationDefaults.episodes} unseen layouts.{" "}
          <a href={resultsHref(training.section).replace(/^\/lab/, "")} className="text-link">See the test results</a>
        </p>
      </figure>
      {first && expert && scratch ? (
        <p className="pickup-context">
          <strong>How we checked the test.</strong> In an earlier experiment,
          a robot following hand-written rules succeeded in {expert.result} attempts.
          The first model trained from scratch managed {scratch.result}.{" "}
          <a href={resultsHref(first.section).replace(/^\/lab/, "")} className="text-link">Compare the two approaches</a>
        </p>
      ) : null}
    </section>
  );
}

function Film({ film }: { film: { name: string; size: number[]; title: string; caption: string } }) {
  return (
    <figure className="lab-glance-film">
      <video
        controls
        preload="none"
        playsInline
        muted
        poster={poster(film.name)}
        width={film.size[0]}
        height={film.size[1]}
        aria-label={film.title}
      >
        <source src={`/video/${film.name}.mp4`} type="video/mp4" />
        <a href={`/video/${film.name}.mp4`} className="text-link">
          {film.title} (MP4)
        </a>
      </video>
      <figcaption>
        <strong>{film.title}.</strong> {film.caption}
      </figcaption>
    </figure>
  );
}

export function LabGlance() {
  const one = span(pruning.one.pruned);
  const turn = span(pruning.turn.pruned);
  const full = span(pruning.full.pruned);
  const memory = span(pruning.full.memory.pruned);
  const without = pruning.full.memory.without.map((count) => count.successes);
  const named = span(pruning.named.trained);
  const heldout = span(pruning.named.heldout);
  const filmed = pruning.full.memory.film.result.split("/");
  const reason = pruning.reasoning;
  const robust = pruning.robustness;
  const looks = span([...robust.lighting, ...robust.camera, ...robust.bench]);
  const movedCamera = span(robust.pretrainedPaired.camera);

  const results = [
    {
      value: one.value,
      of: one.of,
      title: "It cuts a side shoot off the stem.",
      text: "One shoot, already facing the robot. Two training runs that differ only in their random start both land here.",
    },
    {
      value: turn.value,
      of: turn.of,
      title: "It turns the plant first, then cuts.",
      text: "The shoot can point any way. The robot holds a button only when the shoot faces away, and lets go once it faces the arm.",
    },
    {
      value: full.value,
      of: full.of,
      title: "It prunes the whole plant.",
      text: "The robot has to turn and cut repeatedly to reach two or three shoots. It took longer to learn this task. Two runs finished near 80 successes and the third improved late. Most failed attempts ran out of time.",
    },
    {
      value: memory.value,
      of: memory.of,
      title: "A one-second memory makes it more reliable.",
      text: `The robot also sees the picture from one second ago. Over three training runs it prunes ${pruning.full.memory.pruned.map((c) => c.successes).join(", ")} plants out of ${memory.of}. Without that memory the same test gave ${without.join(", ")} successes.`,
    },
    {
      id: "reasoning",
      value: reason.v2.trained.successes,
      of: reason.v2.trained.episodes,
      title: "It reasons, then acts.",
      text: `For “cut the second shoot from the top” or “cut the shoot named on the label”, a vision model lists the parts of the plant. The robot remembers what it read even after the label turns out of view. A language model writes a short program to choose the shoot. The robot then makes the cut, restarting if it reaches for a shoot it cannot get to. It averaged ${reason.v2.trained.successes} of ${reason.v2.trained.episodes} with familiar instructions and ${reason.v2.heldout.successes} of ${reason.v2.heldout.episodes} with new ones. Without reasoning it solved ${reason.baseline.successes} of ${reason.baseline.episodes}.`,
    },
    {
      value: movedCamera.value,
      of: movedCamera.of,
      title: "A pretrained vision model helps when the camera moves.",
      text: `Changing the lights, camera position or bench brought the original model down to ${looks.value} successes in ${looks.of} attempts. We kept the pretrained image model (DINOv2) fixed and trained the robot on the same demonstrations rendered in different rooms. In two runs it scored ${robust.pretrainedPaired.plain.map((c) => c.successes).join(" and ")} of ${movedCamera.of} in the original room, ${robust.pretrainedPaired.lighting.map((c) => c.successes).join(" and ")} with new lighting, ${robust.pretrainedPaired.camera.map((c) => c.successes).join(" and ")} with the camera moved and ${robust.pretrainedPaired.bench.map((c) => c.successes).join(" and ")} on a different bench.`,
    },
    {
      value: named.value,
      of: named.of,
      title: "It cuts the shoot you name.",
      text: `For “cut the lowest shoot” it chooses the right shoot far more often than chance. With unfamiliar phrasing it manages ${heldout.value} of ${heldout.of} attempts. Its vocabulary lacks words such as “bottom”.`,
    },
  ];

  const films = [
    {
      name: reason.v2.film.name,
      size: [1280, 720],
      title: "Eyes, memory and a written program",
      caption: `The program it writes and what it remembers are shown as it works, including an instruction it never saw in training, a label it reads, turns away from, and still remembers, and a reset after which it turns the plant and cuts. In the run filmed, this final version with the reset solved ${reason.v2.filmed.successes} of ${reason.v2.filmed.episodes} with training instructions and ${reason.v2.filmedHeldout.successes} of ${reason.v2.filmedHeldout.episodes} with new instructions; averaged over repeated runs, ${reason.v2.trained.successes} and ${reason.v2.heldout.successes}.`,
    },
    {
      name: reason.film.name,
      size: [1280, 720],
      title: "First version: notes in words",
      caption: `The robot's note is shown as it writes it. The last episode turns the plant to read a hidden label, remembers it, and cuts. With reasoning it solved ${reason.twoLevel.successes} of ${reason.twoLevel.episodes}; without, ${reason.baseline.successes} of ${reason.baseline.episodes}.`,
    },
    {
      name: pruning.turn.film.name,
      size: [1920, 1080],
      title: "Turn the plant, then cut",
      caption: `The learned policy partway through training, when it pruned ${pruning.turn.film.pruned.successes} of ${pruning.turn.film.pruned.episodes}.`,
    },
    {
      name: pruning.full.memory.film.name,
      size: [1280, 720],
      title: "Prune the whole plant, with a one-second memory",
      caption: `The best policy so far, which pruned ${filmed[0]} of ${filmed[1]} plants. Quiet stretches play at double speed.`,
    },
  ];

  return (
    <>
      <PickupResults />
      <section id="pruning-results" aria-labelledby="glance-title" className="prune-glance">
        <h2 id="glance-title" className="glance-heading">Can the robot prune a plant?</h2>
        <p className="glance-lead">
          In the next task, the robot uses two buttons to turn the plant. It has to cut the side shoots
          without touching the flower. Watch how it remembers a label even after the pot turns.
        </p>
        <Film film={films[0]} />
        <p className="prune-note">
          After the final cut, a script opens the gripper and pulls it back to show the plant in each film.
        </p>
        <Reveal label="Show more pruning videos" detail={films.length - 1}>
          <div className="prune-films">
            {films.slice(1).map((film) => <Film key={film.name} film={film} />)}
          </div>
        </Reveal>
        <h3 className="prune-results-heading">What changed the success rate?</h3>
        <p className="prune-note">
          Each result counts successful attempts. A range shows the lowest and highest counts across training runs.
        </p>
        <ul className="prune-results">
          {results.map((result) => (
            <li id={result.id} key={result.title}>
              <h4>{result.title}</h4>
              <p className="prune-number">
                <strong>{result.value}</strong> of {result.of} tries
              </p>
              <p className="prune-explanation">{result.text}</p>
            </li>
          ))}
        </ul>
        <Link href={`#${SECTIONS.flower.id}`} className="text-link">
          See every step toward pruning and its measurements
        </Link>
      </section>
    </>
  );
}
