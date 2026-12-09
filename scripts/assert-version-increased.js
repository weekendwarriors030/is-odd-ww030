const [previous, current] = process.argv.slice(2);

function parse(version) {
  if (!/^\d+\.\d+\.\d+$/.test(version || '')) {
    throw new Error(`Expected a stable MAJOR.MINOR.PATCH version, got: ${version}`);
  }

  return version.split('.').map(BigInt);
}

function compare(left, right) {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) {
      return left[index] > right[index] ? 1 : -1;
    }
  }

  return 0;
}

try {
  if (!previous || !current) {
    throw new Error('Usage: assert-version-increased.js <previous> <current>');
  }

  if (compare(parse(current), parse(previous)) <= 0) {
    throw new Error(`Version must increase: ${previous} -> ${current}`);
  }

  console.log(`Version increased: ${previous} -> ${current}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
