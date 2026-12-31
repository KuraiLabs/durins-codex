/* Published guide content lives here. Keep article IDs in sync with guides.js. */
window.ARTICLES = {
  "seven-elements": {
    title: "The Seven Elements of Teyvat",
    category: "Foundations",
    level: "Beginner",
    readTime: "5 min read",
    intro: "Before learning reactions, builds or team rotations, get comfortable with the seven elements. They are the basic language of combat in Teyvat.",
    sections: [
      { heading: "The seven elements", paragraphs: ["Most playable characters use one of seven elements: Anemo, Geo, Electro, Dendro, Hydro, Pyro or Cryo. A character's element influences which reactions they can create and which teams they can support.", "The Traveler is a special case: their element can change as they resonate with different Statues of The Seven."] },
      { heading: "What each element does", type: "table", headers: ["Element", "Common theme in combat"], rows: [
        ["Anemo", "Often interacts with other elements through Swirl and can group or support enemies."],
        ["Geo", "Can create Crystallize shards when reacting with Pyro, Hydro, Electro or Cryo; often offers defensive utility."],
        ["Electro", "Participates in reactions including Electro-Charged, Overloaded, Quicken and related Dendro reactions."],
        ["Dendro", "Combines with Hydro and Electro to create powerful reaction families such as Bloom and Quicken."],
        ["Hydro", "A versatile element used in reactions with Pyro, Cryo, Electro and Dendro."],
        ["Pyro", "Creates strong amplifying and transformative reactions, including Vaporize, Melt and Overloaded."],
        ["Cryo", "Can help trigger Melt, Freeze and Superconduct when combined with compatible elements."]
      ] },
      { heading: "Elemental application", paragraphs: ["Applying an element means putting its elemental status onto an enemy or object. Attacks do not all apply their element in the same way: some hits apply it, while others deal damage without adding a new elemental application.", "This distinction becomes important when learning why a reaction happens on one hit but not the next. Advanced guides will explore elemental application rules and internal cooldowns in more detail."] },
      { heading: "A useful first principle", callout: "An element is not a complete build or role by itself. A character's abilities, stats, weapon, teammates and the situation all matter.", paragraphs: ["When reading a character guide, start by asking three questions: what element do they use, how do their abilities apply it, and what does their team want that element to do?"] }
    ],
    next: [{ id: "elemental-reactions", title: "Understanding Elemental Reactions", level: "Beginner", description: "Learn what happens when elements meet." }],
    previous: null
  }
};
