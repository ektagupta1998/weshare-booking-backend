const crypto = require("crypto");

const generateSignature = require("../utils/generateSignature");

describe("generateSignature", () => {
  afterEach(() => {jest.restoreAllMocks()}
);

  test( "should generate deterministic signature",() => {
      jest
        .spyOn(Date, "now")
        .mockReturnValue(1700000000000);

      const result = generateSignature("supplier123","secret456");

      const timestamp = Math.floor(1700000000000 / 1000);

      const expected = crypto
        .createHash("sha256")
        .update(
          `supplier123secret456${timestamp}`
        )
        .digest("hex");

      expect(result.signature).toBe(expected);

      expect(result.timestamp).toBe(timestamp);
    }
  );

  test("should generate different signatures for different timestamps",() => {
      jest
        .spyOn(Date, "now")
        .mockReturnValueOnce(1700000000000)
        .mockReturnValueOnce(1800000000000);

      const first = generateSignature("supplier123","secret456");

      const second = generateSignature("supplier123","secret456");

      expect(first.signature).not.toBe(second.signature);
    }
  );
});