import type { RoundTwoTopicDefinition } from "./round-two-topic-definitions";

export const ROUND_TWO_TOPIC_DEFINITIONS_PART_ONE: RoundTwoTopicDefinition[] = [
  {
    id: "os",
    title: { en: "Operating systems", ru: "Операционные системы" },
    pairs: [
      [
        {
          en: "Which OS is developed by Apple for laptops?",
          ru: "Какую ОС компания Apple разрабатывает для ноутбуков?"
        },
        { en: "macOS", ru: "macOS" }
      ],
      [
        {
          en: "Which OS is most commonly used on open-source servers?",
          ru: "Какая ОС чаще всего используется на open-source серверах?"
        },
        { en: "Linux", ru: "Linux" }
      ],
      [
        { en: "What is the kernel used by Android?", ru: "Какое ядро используется в Android?" },
        { en: "Linux Kernel", ru: "Ядро Linux" }
      ],
      [
        {
          en: "Which Unix command prints the current directory?",
          ru: "Какая Unix-команда выводит текущую директорию?"
        },
        { en: "pwd", ru: "pwd" }
      ],
      [
        {
          en: "Which Linux process usually has PID 1 in systemd-based systems?",
          ru: "Какой процесс в Linux обычно имеет PID 1 в системах с systemd?"
        },
        { en: "systemd", ru: "systemd" }
      ]
    ]
  },
  {
    id: "databases",
    title: { en: "Databases", ru: "Базы данных" },
    pairs: [
      [
        {
          en: "Which language is used for queries against relational databases?",
          ru: "Какой язык используют для запросов к реляционным базам данных?"
        },
        { en: "SQL", ru: "SQL" }
      ],
      [
        {
          en: "What is a popular document-oriented NoSQL database called?",
          ru: "Как называется популярная документо-ориентированная NoSQL база данных?"
        },
        { en: "MongoDB", ru: "MongoDB" }
      ],
      [
        {
          en: "Which PostgreSQL index works well for full-text search?",
          ru: "Какой индекс PostgreSQL хорошо подходит для полнотекстового поиска?"
        },
        { en: "GIN", ru: "GIN" }
      ],
      [
        {
          en: "Which SQL command removes a table completely?",
          ru: "Какая SQL-команда полностью удаляет таблицу?"
        },
        { en: "DROP TABLE", ru: "DROP TABLE" }
      ],
      [
        {
          en: "What is the replication pattern with one leader and multiple replicas called?",
          ru: "Как называется репликация с одним лидером и множеством реплик?"
        },
        { en: "Master-Slave", ru: "Master-Slave" }
      ]
    ]
  },
  {
    id: "cinema",
    title: { en: "Cinema", ru: "Кино" },
    pairs: [
      [
        { en: "Who directed Interstellar?", ru: "Кто снял «Интерстеллар»?" },
        { en: "Christopher Nolan", ru: "Кристофер Нолан" }
      ],
      [
        {
          en: "What is the Academy of Motion Picture Arts and Sciences award called?",
          ru: "Как называется премия Академии кинематографических искусств и наук?"
        },
        { en: "Oscar", ru: "Оскар" }
      ],
      [
        {
          en: "Which film won the Oscar for Best Picture in 2020?",
          ru: "Какой фильм получил «Оскар» за лучший фильм в 2020 году?"
        },
        { en: "Parasite", ru: "Паразиты" }
      ],
      [
        {
          en: "Who played Iron Man in the Marvel Cinematic Universe?",
          ru: "Кто сыграл Железного человека в киновселенной Marvel?"
        },
        { en: "Robert Downey Jr", ru: "Роберт Дауни-младший" }
      ],
      [
        {
          en: "What is filming in one continuous take called?",
          ru: "Как называется съёмка одним непрерывным дублем?"
        },
        { en: "One Shot", ru: "One Shot" }
      ]
    ]
  }
];
