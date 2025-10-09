import axios from "axios";
import fs from "fs";
import path from "path";
import FormData from "form-data";
import dotenv from "dotenv";
dotenv.config();

export interface UploadedFile {
  name: string;
  size: number;
  mimetype: string;
  localPath: string;
}

export class FileService {
  private pinataJwt?: string;

  constructor() {
    this.pinataJwt = process.env.PINATA_JWT;
    if (!this.pinataJwt) {
      // We allow running without Pinata for dev, but uploads will fail
      console.warn(
        "[FileService] PINATA_JWT not set. Pinata uploads will fail."
      );
    }
  }

  async uploadToPinata(
    file: UploadedFile
  ): Promise<{ ipfsHash: string; gatewayUrl: string }> {
    if (!this.pinataJwt)
      throw new Error("PINATA_JWT is required for IPFS uploads");

    const form = new FormData();
    form.append("file", fs.createReadStream(file.localPath), {
      filename: path.basename(file.localPath),
      contentType: file.mimetype,
      knownLength: file.size,
    });

    const res = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      form,
      {
        headers: {
          Authorization: `Bearer ${this.pinataJwt}`,
          ...form.getHeaders(),
        },
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
      }
    );

    const ipfsHash = res.data.IpfsHash as string;
    const gateway = process.env.PINATA_GATEWAY;
    return { ipfsHash, gatewayUrl: `${gateway}/${ipfsHash}` };
  }
}
