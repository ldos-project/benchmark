window.BENCHMARK_DATA = {
  "lastUpdate": 1798896694807,
  "repoUrl": "https://github.com/ldos-project/asterinas",
  "entries": {
    "boot_lat": [
      {
        "commit": {
          "author": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "committer": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "id": "c759236bfbf7060a79901b6f96cf3cbe3d55a7f4",
          "message": "Update timeout stdin",
          "timestamp": "2026-12-14T23:35:43Z",
          "url": "https://github.com/ldos-project/asterinas/commit/c759236bfbf7060a79901b6f96cf3cbe3d55a7f4"
        },
        "date": 1797302559972,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.95",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.80",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261214-234006"
      },
      {
        "commit": {
          "author": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "committer": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "id": "c759236bfbf7060a79901b6f96cf3cbe3d55a7f4",
          "message": "Update timeout stdin",
          "timestamp": "2026-12-14T23:35:43Z",
          "url": "https://github.com/ldos-project/asterinas/commit/c759236bfbf7060a79901b6f96cf3cbe3d55a7f4"
        },
        "date": 1797321699007,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.82",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261215-050001"
      },
      {
        "commit": {
          "author": {
            "name": "Gaurav Vipat",
            "username": "gvipat",
            "email": "37859950+gvipat@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a18f737de4bce92cfbe48fb5caaeb49c7fce76eb",
          "message": "Fix benchmark timeout (#391)\n\nAdd a timeout to the benchmark\n[action.yml](.github/actions/benchmark/action.yml) to match\n`timeout-minutes` in\n[benchmark_x86.yml](.github/workflows/benchmark_x86.yml) which `act`\ndoes not enforce.\n\nUpdate the benchmark scripts to rebuild disk and initramfs images\nnightly, and delete failed job's containers.",
          "timestamp": "2026-12-15T22:59:36Z",
          "url": "https://github.com/ldos-project/asterinas/commit/a18f737de4bce92cfbe48fb5caaeb49c7fce76eb"
        },
        "date": 1797391632367,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.80",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261215-235637"
      },
      {
        "commit": {
          "author": {
            "name": "Gaurav Vipat",
            "username": "gvipat",
            "email": "37859950+gvipat@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a18f737de4bce92cfbe48fb5caaeb49c7fce76eb",
          "message": "Fix benchmark timeout (#391)\n\nAdd a timeout to the benchmark\n[action.yml](.github/actions/benchmark/action.yml) to match\n`timeout-minutes` in\n[benchmark_x86.yml](.github/workflows/benchmark_x86.yml) which `act`\ndoes not enforce.\n\nUpdate the benchmark scripts to rebuild disk and initramfs images\nnightly, and delete failed job's containers.",
          "timestamp": "2026-12-15T22:59:36Z",
          "url": "https://github.com/ldos-project/asterinas/commit/a18f737de4bce92cfbe48fb5caaeb49c7fce76eb"
        },
        "date": 1797409510659,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.80",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261216-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b2713914ecc6f769553a6844f4da63286ed99066",
          "message": "Export OQueue and Element metadata at build time (#380)\n\nThis exports OQueue and Element metadata during macro expansion. It has tools to capture this into a big file representing the whole systems set of metadata.\n\nHere is an example of the output:\nhttps://gist.github.com/arthurp/0565ee61bdf43bfc380943f27105036b\n\n\n## Unavoidable limitation\n\nRust macros are syntactic, so it's not possible to determine the actual type referenced by an identifier in the macro. This means that the names may not match between the OQueue definition and the type definition.\n\n## Motivation\n\nPolicy evolution requires information about the available OQueues and this will provide better information than just providing the source code.",
          "timestamp": "2026-12-16T21:50:16Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b2713914ecc6f769553a6844f4da63286ed99066"
        },
        "date": 1797496061651,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.94",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.85",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261217-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797582437409,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.81",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261218-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797668815644,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.82",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261219-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797756341023,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.80",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261220-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1797842105814,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.84",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261221-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1797927549111,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.92",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.89",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261222-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798014574165,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.80",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261223-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798100788898,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.81",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261224-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798187209585,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.81",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261225-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798273619412,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.84",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261226-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798359873823,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.79",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261227-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798446519033,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.83",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261228-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798533047553,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.94",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.82",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261229-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "013c6e0aee5ae6cc9a15a4786442c0669a3d421a",
          "message": "Reinstate upstream changes accidentally dropped in #374 (#397)\n\n#374 didn't correctly merge some upstream changes, effectively rolling\nback upstream changes. In future merges, this is seen as a rollback and\nit causes a lot of conflicts.\n\nYou can see the issue by comparing:\n\nThe changes between the last merged upstream with main on the PCI\ndriver.\n```\n# git diff --stat 41948352 main -- kernel/core/comps/pci\n kernel/core/comps/pci/Cargo.toml                |   2 +-\n kernel/core/comps/pci/src/arch/arm/mod.rs       |   4 +-\n kernel/core/comps/pci/src/arch/loongarch/mod.rs |  18 +++++---\n kernel/core/comps/pci/src/arch/riscv/mod.rs     |  18 +++++---\n kernel/core/comps/pci/src/arch/x86/mod.rs       |  13 +++---\n kernel/core/comps/pci/src/bus.rs                | 173 ++++++++++++++++++++++++++++++++++++++--------------------------------------\n kernel/core/comps/pci/src/capability/mod.rs     |  30 +++++++++-----\n kernel/core/comps/pci/src/capability/msix.rs    | 257 +++++++++++++++++++++++++++++------------------------------------------------------------------------------------\n kernel/core/comps/pci/src/capability/vendor.rs  |  30 +++++++-------\n kernel/core/comps/pci/src/cfg_space.rs          |  38 +++++++++--------\n kernel/core/comps/pci/src/common_device.rs      |  39 ++++++++++++++---\n kernel/core/comps/pci/src/lib.rs                | 213 +++++++++++++++++++++++++++++++++++----------------------------------------------------------\n 12 files changed, 357 insertions(+), 478 deletions(-)\n```\n\nAnd the same code compared to the state after this clean up PR:\n\n```\n# git diff --stat 41948352 arthurp/repair-november-upstream-sync -- kernel/core/comps/pci\n kernel/core/comps/pci/Cargo.toml                |  1 +\n kernel/core/comps/pci/src/arch/arm/mod.rs       |  4 ++--\n kernel/core/comps/pci/src/arch/loongarch/mod.rs | 18 +++++++++++++-----\n kernel/core/comps/pci/src/arch/riscv/mod.rs     | 18 +++++++++++++-----\n kernel/core/comps/pci/src/arch/x86/mod.rs       | 13 +++++++------\n kernel/core/comps/pci/src/capability/msix.rs    | 19 +++++++++++++------\n kernel/core/comps/pci/src/capability/vendor.rs  |  4 ++--\n kernel/core/comps/pci/src/cfg_space.rs          | 17 +++++++++--------\n 8 files changed, 60 insertions(+), 34 deletions(-)\n```\n\nManual review will include spot checking changes by looking at diffs\nsimilar to the above to make sure things look OK. The \"diff of diffs\"\nshowing how the difference between main and upstream and this branch and\nupstream different is at:\nhttps://gist.github.com/arthurp/9e60c14cdc009314e6ea0350896d1492. The AI\nreview will be done, but may not be effective because it is designed to\nhandle normal forward moving changes.\n\n\nAI: This PR was generated by Codex.",
          "timestamp": "2026-12-29T19:58:51Z",
          "url": "https://github.com/ldos-project/asterinas/commit/013c6e0aee5ae6cc9a15a4786442c0669a3d421a"
        },
        "date": 1798634914680,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.94",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.74",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261230-050007"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798721860415,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.93",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.75",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261231-050008"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798808165149,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.95",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.76",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20270101-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798896694803,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency",
        "description": "Boot latency with a minimal initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency on Linux",
            "value": "0.94",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency on Asterinas",
            "value": "0.82",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20270102-050004"
      }
    ],
    "boot_lat_100MB": [
      {
        "commit": {
          "author": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "committer": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "id": "c759236bfbf7060a79901b6f96cf3cbe3d55a7f4",
          "message": "Update timeout stdin",
          "timestamp": "2026-12-14T23:35:43Z",
          "url": "https://github.com/ldos-project/asterinas/commit/c759236bfbf7060a79901b6f96cf3cbe3d55a7f4"
        },
        "date": 1797302559609,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.05",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.90",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261214-234006"
      },
      {
        "commit": {
          "author": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "committer": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "id": "c759236bfbf7060a79901b6f96cf3cbe3d55a7f4",
          "message": "Update timeout stdin",
          "timestamp": "2026-12-14T23:35:43Z",
          "url": "https://github.com/ldos-project/asterinas/commit/c759236bfbf7060a79901b6f96cf3cbe3d55a7f4"
        },
        "date": 1797321698610,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.05",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.92",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261215-050001"
      },
      {
        "commit": {
          "author": {
            "name": "Gaurav Vipat",
            "username": "gvipat",
            "email": "37859950+gvipat@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a18f737de4bce92cfbe48fb5caaeb49c7fce76eb",
          "message": "Fix benchmark timeout (#391)\n\nAdd a timeout to the benchmark\n[action.yml](.github/actions/benchmark/action.yml) to match\n`timeout-minutes` in\n[benchmark_x86.yml](.github/workflows/benchmark_x86.yml) which `act`\ndoes not enforce.\n\nUpdate the benchmark scripts to rebuild disk and initramfs images\nnightly, and delete failed job's containers.",
          "timestamp": "2026-12-15T22:59:36Z",
          "url": "https://github.com/ldos-project/asterinas/commit/a18f737de4bce92cfbe48fb5caaeb49c7fce76eb"
        },
        "date": 1797391631905,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.91",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261215-235637"
      },
      {
        "commit": {
          "author": {
            "name": "Gaurav Vipat",
            "username": "gvipat",
            "email": "37859950+gvipat@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a18f737de4bce92cfbe48fb5caaeb49c7fce76eb",
          "message": "Fix benchmark timeout (#391)\n\nAdd a timeout to the benchmark\n[action.yml](.github/actions/benchmark/action.yml) to match\n`timeout-minutes` in\n[benchmark_x86.yml](.github/workflows/benchmark_x86.yml) which `act`\ndoes not enforce.\n\nUpdate the benchmark scripts to rebuild disk and initramfs images\nnightly, and delete failed job's containers.",
          "timestamp": "2026-12-15T22:59:36Z",
          "url": "https://github.com/ldos-project/asterinas/commit/a18f737de4bce92cfbe48fb5caaeb49c7fce76eb"
        },
        "date": 1797409510131,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.92",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261216-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b2713914ecc6f769553a6844f4da63286ed99066",
          "message": "Export OQueue and Element metadata at build time (#380)\n\nThis exports OQueue and Element metadata during macro expansion. It has tools to capture this into a big file representing the whole systems set of metadata.\n\nHere is an example of the output:\nhttps://gist.github.com/arthurp/0565ee61bdf43bfc380943f27105036b\n\n\n## Unavoidable limitation\n\nRust macros are syntactic, so it's not possible to determine the actual type referenced by an identifier in the macro. This means that the names may not match between the OQueue definition and the type definition.\n\n## Motivation\n\nPolicy evolution requires information about the available OQueues and this will provide better information than just providing the source code.",
          "timestamp": "2026-12-16T21:50:16Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b2713914ecc6f769553a6844f4da63286ed99066"
        },
        "date": 1797496061180,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.05",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.97",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261217-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797582436920,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.05",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.93",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261218-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797668815149,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.07",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.93",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261219-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797756340557,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.92",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261220-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1797842105386,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.07",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.90",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261221-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1797927548653,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "1.01",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261222-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798014573796,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.92",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261223-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798100788467,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.07",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.91",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261224-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798187209109,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.09",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.90",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261225-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798273618917,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.96",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261226-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798359873360,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.92",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261227-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798446518554,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.05",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.91",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261228-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798533047054,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.93",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261229-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "013c6e0aee5ae6cc9a15a4786442c0669a3d421a",
          "message": "Reinstate upstream changes accidentally dropped in #374 (#397)\n\n#374 didn't correctly merge some upstream changes, effectively rolling\nback upstream changes. In future merges, this is seen as a rollback and\nit causes a lot of conflicts.\n\nYou can see the issue by comparing:\n\nThe changes between the last merged upstream with main on the PCI\ndriver.\n```\n# git diff --stat 41948352 main -- kernel/core/comps/pci\n kernel/core/comps/pci/Cargo.toml                |   2 +-\n kernel/core/comps/pci/src/arch/arm/mod.rs       |   4 +-\n kernel/core/comps/pci/src/arch/loongarch/mod.rs |  18 +++++---\n kernel/core/comps/pci/src/arch/riscv/mod.rs     |  18 +++++---\n kernel/core/comps/pci/src/arch/x86/mod.rs       |  13 +++---\n kernel/core/comps/pci/src/bus.rs                | 173 ++++++++++++++++++++++++++++++++++++++--------------------------------------\n kernel/core/comps/pci/src/capability/mod.rs     |  30 +++++++++-----\n kernel/core/comps/pci/src/capability/msix.rs    | 257 +++++++++++++++++++++++++++++------------------------------------------------------------------------------------\n kernel/core/comps/pci/src/capability/vendor.rs  |  30 +++++++-------\n kernel/core/comps/pci/src/cfg_space.rs          |  38 +++++++++--------\n kernel/core/comps/pci/src/common_device.rs      |  39 ++++++++++++++---\n kernel/core/comps/pci/src/lib.rs                | 213 +++++++++++++++++++++++++++++++++++----------------------------------------------------------\n 12 files changed, 357 insertions(+), 478 deletions(-)\n```\n\nAnd the same code compared to the state after this clean up PR:\n\n```\n# git diff --stat 41948352 arthurp/repair-november-upstream-sync -- kernel/core/comps/pci\n kernel/core/comps/pci/Cargo.toml                |  1 +\n kernel/core/comps/pci/src/arch/arm/mod.rs       |  4 ++--\n kernel/core/comps/pci/src/arch/loongarch/mod.rs | 18 +++++++++++++-----\n kernel/core/comps/pci/src/arch/riscv/mod.rs     | 18 +++++++++++++-----\n kernel/core/comps/pci/src/arch/x86/mod.rs       | 13 +++++++------\n kernel/core/comps/pci/src/capability/msix.rs    | 19 +++++++++++++------\n kernel/core/comps/pci/src/capability/vendor.rs  |  4 ++--\n kernel/core/comps/pci/src/cfg_space.rs          | 17 +++++++++--------\n 8 files changed, 60 insertions(+), 34 deletions(-)\n```\n\nManual review will include spot checking changes by looking at diffs\nsimilar to the above to make sure things look OK. The \"diff of diffs\"\nshowing how the difference between main and upstream and this branch and\nupstream different is at:\nhttps://gist.github.com/arthurp/9e60c14cdc009314e6ea0350896d1492. The AI\nreview will be done, but may not be effective because it is designed to\nhandle normal forward moving changes.\n\n\nAI: This PR was generated by Codex.",
          "timestamp": "2026-12-29T19:58:51Z",
          "url": "https://github.com/ldos-project/asterinas/commit/013c6e0aee5ae6cc9a15a4786442c0669a3d421a"
        },
        "date": 1798634914174,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.07",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.89",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261230-050007"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798721859642,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.07",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.86",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261231-050008"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798808164497,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.06",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.92",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20270101-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798896694073,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~100MB pad)",
        "description": "Boot latency with a ~100MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~100MB pad) on Linux",
            "value": "1.09",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~100MB pad) on Asterinas",
            "value": "0.90",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20270102-050004"
      }
    ],
    "boot_lat_500MB": [
      {
        "commit": {
          "author": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "committer": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "id": "c759236bfbf7060a79901b6f96cf3cbe3d55a7f4",
          "message": "Update timeout stdin",
          "timestamp": "2026-12-14T23:35:43Z",
          "url": "https://github.com/ldos-project/asterinas/commit/c759236bfbf7060a79901b6f96cf3cbe3d55a7f4"
        },
        "date": 1797302559239,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.57",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.38",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261214-234006"
      },
      {
        "commit": {
          "author": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "committer": {
            "name": "gvipat",
            "username": "gvipat",
            "email": "gaurav.vipat@gmail.com"
          },
          "id": "c759236bfbf7060a79901b6f96cf3cbe3d55a7f4",
          "message": "Update timeout stdin",
          "timestamp": "2026-12-14T23:35:43Z",
          "url": "https://github.com/ldos-project/asterinas/commit/c759236bfbf7060a79901b6f96cf3cbe3d55a7f4"
        },
        "date": 1797321698225,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.59",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.39",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261215-050001"
      },
      {
        "commit": {
          "author": {
            "name": "Gaurav Vipat",
            "username": "gvipat",
            "email": "37859950+gvipat@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a18f737de4bce92cfbe48fb5caaeb49c7fce76eb",
          "message": "Fix benchmark timeout (#391)\n\nAdd a timeout to the benchmark\n[action.yml](.github/actions/benchmark/action.yml) to match\n`timeout-minutes` in\n[benchmark_x86.yml](.github/workflows/benchmark_x86.yml) which `act`\ndoes not enforce.\n\nUpdate the benchmark scripts to rebuild disk and initramfs images\nnightly, and delete failed job's containers.",
          "timestamp": "2026-12-15T22:59:36Z",
          "url": "https://github.com/ldos-project/asterinas/commit/a18f737de4bce92cfbe48fb5caaeb49c7fce76eb"
        },
        "date": 1797391631459,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.57",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.38",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261215-235637"
      },
      {
        "commit": {
          "author": {
            "name": "Gaurav Vipat",
            "username": "gvipat",
            "email": "37859950+gvipat@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a18f737de4bce92cfbe48fb5caaeb49c7fce76eb",
          "message": "Fix benchmark timeout (#391)\n\nAdd a timeout to the benchmark\n[action.yml](.github/actions/benchmark/action.yml) to match\n`timeout-minutes` in\n[benchmark_x86.yml](.github/workflows/benchmark_x86.yml) which `act`\ndoes not enforce.\n\nUpdate the benchmark scripts to rebuild disk and initramfs images\nnightly, and delete failed job's containers.",
          "timestamp": "2026-12-15T22:59:36Z",
          "url": "https://github.com/ldos-project/asterinas/commit/a18f737de4bce92cfbe48fb5caaeb49c7fce76eb"
        },
        "date": 1797409509590,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.57",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.42",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261216-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b2713914ecc6f769553a6844f4da63286ed99066",
          "message": "Export OQueue and Element metadata at build time (#380)\n\nThis exports OQueue and Element metadata during macro expansion. It has tools to capture this into a big file representing the whole systems set of metadata.\n\nHere is an example of the output:\nhttps://gist.github.com/arthurp/0565ee61bdf43bfc380943f27105036b\n\n\n## Unavoidable limitation\n\nRust macros are syntactic, so it's not possible to determine the actual type referenced by an identifier in the macro. This means that the names may not match between the OQueue definition and the type definition.\n\n## Motivation\n\nPolicy evolution requires information about the available OQueues and this will provide better information than just providing the source code.",
          "timestamp": "2026-12-16T21:50:16Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b2713914ecc6f769553a6844f4da63286ed99066"
        },
        "date": 1797496060665,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.57",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.44",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261217-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797582436468,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.57",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.49",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261218-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797668814661,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.55",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.39",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261219-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b077d3874c35788e1faceb6ccee1031b7859cb99",
          "message": "Merge upstream commits 019cad00b..419483529 (#394)\n\nAutomated nightly merge of\n[asterinas/asterinas](https://github.com/asterinas/asterinas) `main`\n(`019cad00b..419483529`).\n\nThe merge was conflict-free after rewriting Docker image refs with\n`tools/merge-tool/resolve_image_conflicts.py`.\n\n<details><summary>Upstream commits (1)</summary>\n\n- 419483529 Refactor component name length validation into `DirDentry`\n\n</details>\n\n<details><summary>Image ref rewrites</summary>\n\n```\nldos image version (from HEAD): 0.19.0-ldos-20261214\n\nChanged 0 file(s):\n\nFiles with conflicts remaining (0):\n\nStaged 0 conflict-free file(s):\n```\n</details>",
          "timestamp": "2026-12-18T00:14:47Z",
          "url": "https://github.com/ldos-project/asterinas/commit/b077d3874c35788e1faceb6ccee1031b7859cb99"
        },
        "date": 1797756340093,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.58",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.38",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261220-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1797842104968,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.58",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.37",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261221-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1797927548195,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.55",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.37",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261222-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798014573397,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.57",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.38",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261223-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798100788024,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.56",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.36",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261224-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798187208743,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.56",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.38",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261225-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798273618417,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.64",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.37",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261226-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798359872933,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.56",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.39",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261227-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798446518036,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.59",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.39",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261228-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Aanya",
            "username": "aanyas72",
            "email": "85363702+aanyas72@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1b7fb0aa45f9fbaefd195165050de82cc2a331ef",
          "message": "Add nightly upstream sync dry-run workflow (#372)",
          "timestamp": "2026-12-21T02:16:13Z",
          "url": "https://github.com/ldos-project/asterinas/commit/1b7fb0aa45f9fbaefd195165050de82cc2a331ef"
        },
        "date": 1798533046566,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.56",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.36",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261229-050006"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "013c6e0aee5ae6cc9a15a4786442c0669a3d421a",
          "message": "Reinstate upstream changes accidentally dropped in #374 (#397)\n\n#374 didn't correctly merge some upstream changes, effectively rolling\nback upstream changes. In future merges, this is seen as a rollback and\nit causes a lot of conflicts.\n\nYou can see the issue by comparing:\n\nThe changes between the last merged upstream with main on the PCI\ndriver.\n```\n# git diff --stat 41948352 main -- kernel/core/comps/pci\n kernel/core/comps/pci/Cargo.toml                |   2 +-\n kernel/core/comps/pci/src/arch/arm/mod.rs       |   4 +-\n kernel/core/comps/pci/src/arch/loongarch/mod.rs |  18 +++++---\n kernel/core/comps/pci/src/arch/riscv/mod.rs     |  18 +++++---\n kernel/core/comps/pci/src/arch/x86/mod.rs       |  13 +++---\n kernel/core/comps/pci/src/bus.rs                | 173 ++++++++++++++++++++++++++++++++++++++--------------------------------------\n kernel/core/comps/pci/src/capability/mod.rs     |  30 +++++++++-----\n kernel/core/comps/pci/src/capability/msix.rs    | 257 +++++++++++++++++++++++++++++------------------------------------------------------------------------------------\n kernel/core/comps/pci/src/capability/vendor.rs  |  30 +++++++-------\n kernel/core/comps/pci/src/cfg_space.rs          |  38 +++++++++--------\n kernel/core/comps/pci/src/common_device.rs      |  39 ++++++++++++++---\n kernel/core/comps/pci/src/lib.rs                | 213 +++++++++++++++++++++++++++++++++++----------------------------------------------------------\n 12 files changed, 357 insertions(+), 478 deletions(-)\n```\n\nAnd the same code compared to the state after this clean up PR:\n\n```\n# git diff --stat 41948352 arthurp/repair-november-upstream-sync -- kernel/core/comps/pci\n kernel/core/comps/pci/Cargo.toml                |  1 +\n kernel/core/comps/pci/src/arch/arm/mod.rs       |  4 ++--\n kernel/core/comps/pci/src/arch/loongarch/mod.rs | 18 +++++++++++++-----\n kernel/core/comps/pci/src/arch/riscv/mod.rs     | 18 +++++++++++++-----\n kernel/core/comps/pci/src/arch/x86/mod.rs       | 13 +++++++------\n kernel/core/comps/pci/src/capability/msix.rs    | 19 +++++++++++++------\n kernel/core/comps/pci/src/capability/vendor.rs  |  4 ++--\n kernel/core/comps/pci/src/cfg_space.rs          | 17 +++++++++--------\n 8 files changed, 60 insertions(+), 34 deletions(-)\n```\n\nManual review will include spot checking changes by looking at diffs\nsimilar to the above to make sure things look OK. The \"diff of diffs\"\nshowing how the difference between main and upstream and this branch and\nupstream different is at:\nhttps://gist.github.com/arthurp/9e60c14cdc009314e6ea0350896d1492. The AI\nreview will be done, but may not be effective because it is designed to\nhandle normal forward moving changes.\n\n\nAI: This PR was generated by Codex.",
          "timestamp": "2026-12-29T19:58:51Z",
          "url": "https://github.com/ldos-project/asterinas/commit/013c6e0aee5ae6cc9a15a4786442c0669a3d421a"
        },
        "date": 1798634913629,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.58",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.29",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261230-050007"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798721858940,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.56",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.31",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20261231-050008"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798808163777,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.58",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.34",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20270101-050005"
      },
      {
        "commit": {
          "author": {
            "name": "Arthur Peters",
            "username": "arthurp",
            "email": "amp@cs.utexas.edu"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0cbedb1cac993fc443a9a049bbd700d5147af2ae",
          "message": "Merge upstream commits 419483529..bc0ae69c (up to 2026-12-29) (#398)\n\nMerge of [asterinas/asterinas](https://github.com/asterinas/asterinas) main (419483529..bc0ae69c).",
          "timestamp": "2026-12-30T21:29:54Z",
          "url": "https://github.com/ldos-project/asterinas/commit/0cbedb1cac993fc443a9a049bbd700d5147af2ae"
        },
        "date": 1798896693379,
        "tool": "customSmallerIsBetter",
        "title": "[Boot] Boot latency (~500MB pad)",
        "description": "Boot latency with a ~500MB-padded initramfs (measured via /proc/uptime)",
        "display": true,
        "benches": [
          {
            "name": "Boot latency (~500MB pad) on Linux",
            "value": "1.58",
            "unit": "sec",
            "extra": "linux_result"
          },
          {
            "name": "Boot latency (~500MB pad) on Asterinas",
            "value": "1.35",
            "unit": "sec",
            "extra": "aster_result"
          }
        ],
        "releaseUrl": "https://github.com/ldos-project/benchmark/releases/tag/run-20270102-050004"
      }
    ]
  }
}