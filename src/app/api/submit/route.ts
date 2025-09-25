import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// 파일 시스템(fs)을 쓰므로 런타임을 Node로 고정
export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const { phone, consent } = await req.json();

    // 유효성 체크
    if (!phone || !consent) {
      return NextResponse.json(
        { error: '전화번호와 동의를 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    // 저장 경로: 프로젝트 루트/data/submissions.csv
    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'submissions.csv');

    await fs.mkdir(dataDir, { recursive: true });

    const line = `${String(phone).trim()},${new Date().toISOString()}\n`;
    await fs.appendFile(filePath, line, 'utf8');

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
