export interface Developer {
  name: string;
  description: string;
  url: string;
  alt: string;
}

export const softwareDeveloperList: Developer[] = [
  {
    name: 'Guido van Rossum',
    description: 'A Dutch programmer best known as the creator of the Python programming language. He served as the "Benevolent Dictator For Life" (BDFL) of the Python community until he stepped down in 2018. His work emphasizes code readability and logical syntax, making Python one of the most popular languages in the world.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Guido-portrait-2014-drc.jpg',
    alt: 'Portrait of Guido van Rossum'
  },
  {
    name: 'James Gosling',
    description: 'A Canadian computer scientist, best known as the founder and lead designer behind the Java programming language. He designed the original syntax of Java and implemented the original compiler and virtual machine, revolutionizing cross-platform software development with the "write once, run anywhere" philosophy.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/14/James_Gosling_2008.jpg',
    alt: 'Portrait of James Gosling'
  },
  {
    name: 'Bjarne Stroustrup',
    description: 'A Danish computer scientist most notable for the creation and development of the C++ programming language. He pioneered the addition of object-oriented features to C, creating a language that forms the high-performance backend of everything from operating systems to video game engines.',
    url: 'https://github.com/BjarneStroustrup.png', // Swapped to his GitHub avatar for 100% stability
    alt: 'Portrait of Bjarne Stroustrup'
  },
  {
    name: 'Ada Lovelace',
    description: 'Often regarded as the first computer programmer, Ada Lovelace recognized that Charles Babbage\'s analytical engine had applications beyond pure calculation. She published the first algorithm intended to be carried out by such a machine, laying the conceptual groundwork for modern software development.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg',
    alt: 'Portrait of Ada Lovelace'
  },
  {
    name: 'Alan Turing',
    description: 'A pioneering English mathematician and computer scientist. Turing was highly influential in the development of theoretical computer science, providing a formalisation of the concepts of algorithm and computation with the Turing machine, which can be considered a model of a general-purpose computer.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg',
    alt: 'Portrait of Alan Turing'
  },
  {
    name: 'Grace Hopper',
    description: 'An American computer scientist and United States Navy rear admiral. One of the first programmers of the Harvard Mark I computer, Hopper was a pioneer of computer programming who invented one of the first linkers and popularized the idea of machine-independent programming languages, which led to the development of COBOL.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/37/Grace_Hopper_and_UNIVAC.jpg',
    alt: 'Portrait of Grace Hopper'
  },
  {
    name: 'Dennis Ritchie',
    description: 'An American computer scientist who fundamentally shaped the digital era. Ritchie created the C programming language and, with his long-time colleague Ken Thompson, co-created the Unix operating system. The logic and syntax of C heavily influenced almost all modern programming languages.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Dennis_Ritchie_2011.jpg',
    alt: 'Portrait of Dennis Ritchie'
  },
  {
    name: 'Linus Torvalds',
    description: 'A Finnish-American software engineer who is the creator and historically the principal developer of the Linux kernel. He also created the distributed version control system Git. His work has become the backbone for servers, mainframes, and the Android operating system globally.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/01/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg',
    alt: 'Portrait of Linus Torvalds'
  },
  {
    name: 'Margaret Hamilton',
    description: 'An American computer scientist and systems engineer. Hamilton was the director of the Software Engineering Division of the MIT Instrumentation Laboratory, which developed the on-board flight software for NASA\'s Apollo program. She is credited with coining the term "software engineering".',
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Margaret_Hamilton_-_restoration.jpg',
    alt: 'Portrait of Margaret Hamilton'
  },
  {
    name: 'Tim Berners-Lee',
    description: 'An English computer scientist best known as the inventor of the World Wide Web. He proposed an information management system in 1989, and implemented the first successful communication between a Hypertext Transfer Protocol (HTTP) client and server via the internet in mid-November of that year.',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Sir_Tim_Berners-Lee_%28cropped%29.jpg',
    alt: 'Portrait of Tim Berners-Lee'
  }
];