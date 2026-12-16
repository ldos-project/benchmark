window.BENCHMARK_DATA = {
  "lastUpdate": 1797409510663,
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
      }
    ]
  }
}