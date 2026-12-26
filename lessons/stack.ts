interface Reply { user?: { name: string } }

function readName(reply: Reply): string {
  return reply.user!.name;     // "!" says: trust me
}

console.log(readName({}));
