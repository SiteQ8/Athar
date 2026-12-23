# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> Athar

<!-- film -->
![Ten seconds of Athar: the word beacon gives a command, then the log is measured and the address called every minute comes first](about/flow.gif)

Writes your tshark or Zeek command, and finds the connection that repeats at even intervals.

**[Open it](https://siteq8.github.io/Athar/)** | [How it works](https://siteq8.github.io/Athar/about/) | [بالعربية](#بالعربية)
<!-- /film -->

Athar is a workbench for network forensics. It writes the command for tcpdump, tshark, Zeek, nfdump or Arkime, builds capture filters, measures which connections repeat like a machine, and scores domain names that look random. The name is the Arabic word for a trace (أثر).

It is one page that runs in the browser. There is no server behind it and it works on a machine with no internet, which is where evidence is often read.

## Run it

It needs nothing installed, so it can go to the analysis machine as it is:

```bash
git clone https://github.com/SiteQ8/Athar.git
# then open Athar/index.html in a browser, there is nothing to build
```

## The tools

| Tool | What it does |
|---|---|
| Command forge | Finds the command for a task you describe in a few words. It holds 12 tasks, from DNS queries and files inside a capture to NetFlow, TLS, SMB and capture that can serve as evidence. |
| BPF builder | Puts a capture filter together from its parts, says in plain English what it keeps, and shows it in tcpdump and tshark. |
| Beacon hunter | Reads a Zeek `conn.log`, as text or JSON, or any CSV with a time, a source and a destination, and scores how regular each pair of hosts is. Saves CSV. |
| DGA scorer | Scores a list of domain names by how random they look. Saves CSV. |
| Field reference | Six searchable tables: Zeek logs, capture filters, tshark display filters, nfdump, JA3, and signs of data leaving. |
| Second opinion | Optional. Sends one artifact to a language model you choose and shows the answer. |

The first five send nothing anywhere. The last one sends what you paste to the address you type, and only when you press the button. Any service that accepts the common chat completions request will do, including one on your own machine, and the address, the model and the key are kept only until you close the page. On a real case, sending evidence out may break the chain of custody, so use a model inside your network, or lab data.

## How the scores work

**Beacons.** The score is `0.55 × regularity + 0.22 × size + 0.23 × count`.

- *Regularity* comes from how far the gaps between connections stray from their median, as the median absolute deviation divided by the median. A few odd gaps do not spoil it, as they would with a standard deviation.
- *Size* comes from how much the bytes of each connection vary.
- *Count* grows with the logarithm of the number of connections and is full at 40. A pair with fewer than 6 is marked, because a few points cannot show a rhythm.

In the sample on the page, a program that connects every minute scores 0.97, one that connects about every five minutes 0.78, and a person browsing 0.23.

**Domain names.** The part before the ending is scored, so `example.com.kw` is read as `example`. The largest share, about a third, is how many neighboring letters are common in English. Entropy, consonants in a row, length, digits and an ending that is often abused make up the rest.

## Limits

- A score says what deserves a look. Updates and health checks are as regular as malware, so check the destination, and check a name against the age of its registration.
- Names of content networks and cloud resources look random too, and so does an Arabic name, which DNS writes in Latin letters after `xn--`. A phishing name made of real words does not.
- The letter pairs are English, so names in other languages score a little higher than they should.
- Everything is read into the memory of the browser. For a large log, cut out the hosts you care about first, or use RITA.
- Capture and analyze only traffic you are authorized to handle.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The incident response chapter of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), explains the chain of custody. Athar has the command that comes before it: whole packets, and a hash of every file before anyone opens one.

Athar is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
يكتب لك أمر tshark أو Zeek، ويبين أي الاتصالات يتكرر بانتظام كما يفعل البرنامج.

**[افتحها](https://siteq8.github.io/Athar/)** | [شرحها](https://siteq8.github.io/Athar/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يشرح كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) سلسلة الحيازة في فصل الاستجابة للحوادث، وتجد في الأداة الأمر الذي يسبقها، وهو حزم كاملة وبصمة لكل ملف قبل أن يفتحه أحد.

أثر من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE). Athar is independent work and is not tied to any training provider, vendor or certification body.
